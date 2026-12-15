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

function normalizeProjects(projects) {
  return projects.map((project, index) => ({
    ...project,
    status: project.status || "published",
    rank: project.rank ?? index + 1,
    stack: Array.isArray(project.stack) ? project.stack : []
  }));
}

export async function getProjects(fallbackProjects) {
  if (!db) return normalizeProjects(fallbackProjects);
  const snap = await getDocs(collection(db, "projects"));
  if (snap.empty) return normalizeProjects(fallbackProjects);
  const remoteProjects = normalizeProjects(
    snap.docs
      .map((projectDoc) => ({ id: projectDoc.id, ...projectDoc.data() }))
      .sort((a, b) => Number(a.rank ?? 9999) - Number(b.rank ?? 9999))
  );
  // Keep explicitly pinned portfolio projects visible even when Firestore has
  // its own managed project list, without duplicating a matching CMS entry.
  const remoteTitles = new Set(remoteProjects.map((project) => project.title?.trim().toLowerCase()));
  const pinnedFallbackProjects = normalizeProjects(fallbackProjects.filter((project) => project.alwaysInclude));
  return [
    ...remoteProjects,
    ...pinnedFallbackProjects.filter((project) => !remoteTitles.has(project.title?.trim().toLowerCase()))
  ];
}

export async function saveProfile(profile) {
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, "site", "profile"), profile, { merge: true });
}

export async function saveProject(project) {
  if (!db) throw new Error("Firebase is not configured.");
  const generatedId = project.title
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (!project.title?.trim()) throw new Error("Project title is required.");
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
    ...(post.createdAt ? {} : { createdAt: serverTimestamp() })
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
