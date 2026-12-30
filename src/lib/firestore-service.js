"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  updateDoc,
  serverTimestamp,
  setDoc
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "./firebase";

export async function getSiteProfile(fallbackProfile) {
  if (!db) return fallbackProfile;
  const snap = await getDoc(doc(db, "site", "profile"));
  return snap.exists() ? { ...fallbackProfile, ...snap.data() } : fallbackProfile;
}

function projectKey(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeStack(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item || "").trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(/[,;|]/).map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function normalizeProject(project, index, fallback = {}) {
  const source = project && typeof project === "object" ? project : {};
  const title = String(source.title || source.name || source.projectName || fallback.title || "").trim();
  if (!title) return null;

  const stack = normalizeStack(source.stack ?? source.technologies ?? source.techStack ?? source.tech);
  return {
    ...fallback,
    ...source,
    id: source.id || fallback.id || projectKey(title) || `project-${index + 1}`,
    title,
    category: String(source.category || source.type || fallback.category || "Project").trim(),
    description: String(source.description || source.summary || source.shortDescription || fallback.description || "Project details are being updated.").trim(),
    stack: stack.length ? stack : normalizeStack(fallback.stack),
    image: typeof source.image === "string" && source.image.trim() ? source.image.trim() : fallback.image || "",
    imageAlt: source.imageAlt || fallback.imageAlt || `${title} project preview`,
    status: source.status || fallback.status || "published",
    rank: Number.isFinite(Number(source.rank)) ? Number(source.rank) : (fallback.rank ?? index + 1),
    featured: source.featured === true || (source.featured == null && fallback.featured === true),
    live: source.live ?? source.liveUrl ?? fallback.live ?? "",
    github: source.github ?? source.githubUrl ?? fallback.github ?? "",
    caseStudy: source.caseStudy ?? fallback.caseStudy ?? ""
  };
}

function normalizeProjects(projects) {
  return (Array.isArray(projects) ? projects : [])
    .map((project, index) => normalizeProject(project, index))
    .filter(Boolean);
}

export async function getProjects(fallbackProjects = []) {
  const fallback = normalizeProjects(fallbackProjects);
  if (!db) return fallback;

  const snap = await getDocs(collection(db, "projects"));
  if (snap.empty) return fallback;

  // Merge partial/legacy Firestore documents into the curated catalogue.
  // A malformed document without a project title is ignored instead of
  // replacing all valid local projects with an empty card.
  const byKey = new Map(fallback.map((project) => [projectKey(project.title), project]));
  const remoteProjects = snap.docs
    .map((projectDoc) => ({ id: projectDoc.id, ...projectDoc.data() }))
    .sort((a, b) => Number(a.rank ?? 9999) - Number(b.rank ?? 9999));

  for (const [index, remote] of remoteProjects.entries()) {
    const title = remote.title || remote.name || remote.projectName;
    const key = projectKey(title);
    if (!key) continue;

    const existing = byKey.get(key);
    const merged = normalizeProject(
      { ...(existing || {}), ...remote, id: remote.id || existing?.id },
      index,
      existing || {}
    );
    if (!merged) continue;

    const hasMeaningfulContent =
      (merged.description && merged.description !== "Project details are being updated.") ||
      merged.live ||
      merged.github ||
      merged.image ||
      merged.caseStudy;
    if (!existing && !hasMeaningfulContent) continue;

    byKey.set(key, merged);
  }

  return [...byKey.values()].sort((a, b) => Number(a.rank ?? 9999) - Number(b.rank ?? 9999));
}

export async function saveProfile(profile) {
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, "site", "profile"), profile, { merge: true });
}

export async function saveProject(project) {
  if (!db) throw new Error("Firebase is not configured.");
  if (!project.title?.trim()) throw new Error("Project title is required.");
  const generatedId = project.title
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const id = project.id || `${generatedId || "project"}-${crypto.randomUUID().slice(0, 8)}`;
  await setDoc(
    doc(db, "projects", id),
    {
      ...project,
      id,
      title: project.title.trim(),
      updatedAt: serverTimestamp(),
      ...(project.createdAt ? {} : { createdAt: serverTimestamp() })
    },
    { merge: true }
  );
  return id;
}

export async function deleteProject(projectId) {
  if (!db) throw new Error("Firebase is not configured.");
  if (!projectId) return;
  await deleteDoc(doc(db, "projects", projectId));
}

export async function uploadProjectImage(file, projectId) {
  if (!storage) throw new Error("Firebase Storage is not configured.");
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Choose a valid image file.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Images must be 5 MB or smaller.");
  }
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
  const imageRef = ref(storage, `project-images/${projectId}/${Date.now()}-${safeName}`);
  await uploadBytes(imageRef, file, { contentType: file.type });
  return getDownloadURL(imageRef);
}

export async function createContactMessage(message) {
  if (!db) throw new Error("Firebase is not configured.");
  await addDoc(collection(db, "messages"), {
    ...message,
    createdAt: serverTimestamp(),
    status: "new"
  });
}


export async function getPosts() {
  if (!db) return [];
  const snap = await getDocs(collection(db, "posts"));
  return snap.docs
    .map((postDoc) => ({ id: postDoc.id, ...postDoc.data() }))
    .sort((a, b) => (b.updatedAt?.toMillis?.() || 0) - (a.updatedAt?.toMillis?.() || 0));
}

export async function savePost(post) {
  if (!db) throw new Error("Firebase is not configured.");
  const slug = (post.slug || post.title || "")
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (!post.title?.trim() || !slug || !post.content?.trim()) {
    throw new Error("Post title, slug and content are required.");
  }
  const id = post.id || `${slug}-${crypto.randomUUID().slice(0, 8)}`;
  await setDoc(doc(db, "posts", id), {
    ...post,
    id,
    slug,
    title: post.title.trim(),
    status: post.status || "draft",
    updatedAt: serverTimestamp(),
    ...(post.createdAt ? {} : { createdAt: serverTimestamp() }),
    ...(post.status === "published" && !post.publishedAt ? { publishedAt: serverTimestamp() } : {})
  }, { merge: true });
  return id;
}

export async function deletePost(postId) {
  if (!db || !postId) throw new Error("Post ID is required.");
  await deleteDoc(doc(db, "posts", postId));
}

export async function getLeads() {
  if (!db) return [];
  const snap = await getDocs(collection(db, "leads"));
  return snap.docs
    .map((leadDoc) => ({ id: leadDoc.id, ...leadDoc.data() }))
    .sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
}

export async function updateLeadStatus(leadId, status) {
  if (!db || !leadId) throw new Error("Lead ID is required.");
  await updateDoc(doc(db, "leads", leadId), { status, updatedAt: serverTimestamp() });
}

export async function deleteLead(leadId) {
  if (!db || !leadId) throw new Error("Lead ID is required.");
  await deleteDoc(doc(db, "leads", leadId));
}

export async function getSeoSettings() {
  if (!db) return {};
  const snap = await getDoc(doc(db, "settings", "seo"));
  return snap.exists() ? snap.data() : {};
}

export async function saveSeoSettings(settings) {
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, "settings", "seo"), { ...settings, updatedAt: serverTimestamp() }, { merge: true });
}


export async function getPublishedPosts() {
  if (!db) return [];
  const postsQuery = query(collection(db, "posts"), where("status", "==", "published"));
  const snap = await getDocs(postsQuery);
  return snap.docs.map((postDoc) => ({ id: postDoc.id, ...postDoc.data() }));
}


export async function getPublishedPostBySlug(slug) {
  if (!db || !slug) return null;
  const postsQuery = query(collection(db, "posts"), where("status", "==", "published"));
  const snap = await getDocs(postsQuery);
  const match = snap.docs.find((postDoc) => postDoc.data().slug === slug);
  return match ? { id: match.id, ...match.data() } : null;
}
