"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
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
  const projectsQuery = query(collection(db, "projects"), orderBy("rank", "asc"));
  const snap = await getDocs(projectsQuery);
  if (snap.empty) return normalizeProjects(fallbackProjects);
  return normalizeProjects(snap.docs.map((projectDoc) => ({ id: projectDoc.id, ...projectDoc.data() })));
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
  const id = project.id || generatedId || crypto.randomUUID();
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
