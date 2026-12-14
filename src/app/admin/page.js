"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { ImagePlus, Plus, Save, ShieldCheck, Trash2 } from "lucide-react";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { deleteProject, getProjects, getSiteProfile, saveProfile, saveProject, uploadProjectImage } from "@/lib/firestore-service";
import AdminChatInbox from "@/components/admin-chat-inbox";
import AdminContentManager from "@/components/admin-content-manager";
import { profile as fallbackProfile } from "@/lib/profile-data";
import Link from "next/link";

export default function AdminPage() {
  const user = useSyncExternalStore(
    (callback) => (auth ? onAuthStateChanged(auth, callback) : () => {}),
    () => auth?.currentUser ?? null,
    () => null
  );
  const adminUser = user && !user.isAnonymous && user.email?.toLowerCase() === "elvisbitolo11@gmail.com" ? user : null;
  const [login, setLogin] = useState({ email: "", password: "" });
  const [profile, setProfile] = useState(fallbackProfile);
  const [projects, setProjects] = useState(fallbackProfile.projects);
  const [status, setStatus] = useState("idle");
  const [uploadingIndex, setUploadingIndex] = useState(null);

  useEffect(() => {
    async function loadAdminData() {
      if (!adminUser) return;
      setStatus("loading");
      try {
        const [remoteProfile, remoteProjects] = await Promise.all([
          getSiteProfile(fallbackProfile),
          getProjects(fallbackProfile.projects)
        ]);
        setProfile(remoteProfile);
        setProjects(remoteProjects);
        setStatus("idle");
      } catch (error) {
        console.error(error);
        setStatus("load-error");
      }
    }
    loadAdminData();
  }, [adminUser]);

  const profileJson = useMemo(() => JSON.stringify(profile, null, 2), [profile]);

  async function handleLogin(event) {
    event.preventDefault();
    if (!auth) {
      setStatus("firebase-missing");
      return;
    }
    setStatus("logging-in");
    try {
      await signInWithEmailAndPassword(auth, login.email, login.password);
      setStatus("idle");
    } catch (error) {
      console.error(error);
      setStatus("login-error");
    }
  }

  async function handleProfileSave(event) {
    event.preventDefault();
    setStatus("saving");
    try {
      await saveProfile(profile);
      const orderedProjects = [...projects].sort((a, b) => Number(a.rank || 0) - Number(b.rank || 0));
      const savedProjects = [];
      for (const [index, project] of orderedProjects.entries()) {
        const rank = index + 1;
        const id = await saveProject({ ...project, rank });
        savedProjects.push({ ...project, id, rank });
      }
      setProjects(savedProjects);
      setStatus("saved");
    } catch (error) {
      console.error(error);
      setStatus("save-error");
    }
  }

  const adminEnabled = process.env.NEXT_PUBLIC_ENABLE_ADMIN === "true";

  if (!adminEnabled) {
    return (
      <main className="admin-page min-h-screen bg-paper px-4 py-10">
        <div className="mx-auto max-w-md rounded-md border border-ink/10 bg-white p-6 shadow-soft">
          <Link href="/" className="text-sm font-black text-copper">
            Back to portfolio
          </Link>
          <div className="mt-8 flex items-center gap-3">
            <div className="rounded-md bg-copper/10 p-2 text-copper">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-black">Admin disabled</h1>
              <p className="mt-1 text-sm text-ink/62">
                The admin area is not available in this build. Set <code>NEXT_PUBLIC_ENABLE_ADMIN=true</code> to enable it.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!adminUser) {
    return (
      <main className="admin-page min-h-screen bg-paper px-4 py-10">
        <div className="mx-auto max-w-md rounded-md border border-ink/10 bg-white p-6 shadow-soft">
          <Link href="/" className="text-sm font-black text-copper">
            Back to portfolio
          </Link>
          <div className="mt-8 flex items-center gap-3">
            <div className="rounded-md bg-moss/10 p-2 text-moss">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-black">Admin Login</h1>
              <p className="mt-1 text-sm text-ink/62">Use a Firebase Auth email and password account.</p>
            </div>
          </div>
          {user && !adminUser ? <p role="alert" className="mt-5 rounded-md bg-red-50 p-3 text-sm font-bold text-red-800">This account is not authorized to access the portfolio CMS. Sign in with the administrator account.</p> : null}
          <form onSubmit={handleLogin} className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-bold">
              Email
              <input
                type="email"
                required
                value={login.email}
                onChange={(event) => setLogin({ ...login, email: event.target.value })}
                className="focus-ring min-h-12 rounded-md border border-ink/10 px-3"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Password
              <input
                type="password"
                required
                value={login.password}
                onChange={(event) => setLogin({ ...login, password: event.target.value })}
                className="focus-ring min-h-12 rounded-md border border-ink/10 px-3"
              />
            </label>
            <button className="focus-ring min-h-11 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-moss">
              {status === "logging-in" ? "Signing in" : "Sign in"}
            </button>
            {!isFirebaseConfigured ? (
              <p className="text-sm font-bold text-copper">Firebase environment variables are missing.</p>
            ) : null}
            {status === "login-error" ? <p className="text-sm font-bold text-copper">Could not sign in. Check your Firebase Auth credentials.</p> : null}
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-page min-h-screen bg-paper py-8">
      <form onSubmit={handleProfileSave} className="section-shell grid gap-6">
        <div className="flex flex-col gap-4 rounded-md border border-ink/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="text-sm font-black text-copper">
              Back to portfolio
            </Link>
            <h1 className="mt-2 text-3xl font-black">Portfolio Admin</h1>
            <p className="mt-1 text-sm text-ink/62">Manage your public profile, projects, articles, enquiries and SEO settings.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => auth && signOut(auth)}
              className="focus-ring rounded-md border border-ink/10 px-4 py-2 text-sm font-bold"
            >
              Sign out
            </button>
            <button className="focus-ring inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-moss">
              <Save size={17} />
              Save to Firestore
            </button>
          </div>
        </div>

        <section className="rounded-md border border-ink/10 bg-white p-5">
          <h2 className="text-xl font-black">Profile</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <TextInput label="Name" value={profile.name} onChange={(name) => setProfile({ ...profile, name })} />
            <TextInput label="Role" value={profile.role} onChange={(role) => setProfile({ ...profile, role })} />
            <TextInput label="Email" value={profile.email} onChange={(email) => setProfile({ ...profile, email })} />
            <TextInput label="Location" value={profile.location} onChange={(location) => setProfile({ ...profile, location })} />
          </div>
          <label className="mt-4 grid gap-2 text-sm font-bold">
            Summary
            <textarea
              rows={5}
              value={profile.summary}
              onChange={(event) => setProfile({ ...profile, summary: event.target.value })}
              className="focus-ring rounded-md border border-ink/10 p-3"
            />
          </label>
          <details className="mt-5 rounded-md border border-ink/10 p-4">
            <summary className="cursor-pointer text-sm font-black">Advanced JSON view</summary>
            <pre className="mt-4 overflow-auto rounded-md bg-ink p-4 text-xs leading-6 text-white">{profileJson}</pre>
          </details>
        </section>

        <section className="rounded-md border border-ink/10 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">Projects</h2>
              <p className="mt-1 text-sm font-medium text-ink/65">
                Manage project content, screenshots, visibility and display order.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setProjects((current) => [
                  ...current,
                  {
                    id: "",
                    title: "New Project",
                    category: "Web Project",
                    description: "",
                    stack: [],
                    github: "",
                    live: "",
                    image: "",
                    imageAlt: "",
                    caseStudy: "",
                    featured: false,
                    status: "draft"
                  }
                ])
              }
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-bold text-white hover:bg-moss"
            >
              <Plus size={17} />
              Add project
            </button>
          </div>

          <div className="mt-5 grid gap-5">
            {projects.map((project, index) => (
              <article key={project.id || `new-project-${index}`} className="rounded-lg border border-ink/15 bg-paper p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-ink/55">
                      Project {index + 1}
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${project.status === "published" ? "bg-moss/15 text-moss" : "bg-copper/15 text-copper"}`}>
                      {project.status === "published" ? "Published" : "Draft"}
                    </span>
                    {project.featured ? <span className="rounded-full bg-copper/15 px-2.5 py-1 text-xs font-bold text-copper">Featured</span> : null}
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const confirmed = window.confirm(`Delete "${project.title}"? This cannot be undone.`);
                      if (!confirmed) return;
                      try {
                        if (project.id) await deleteProject(project.id);
                        setProjects((current) => current.filter((_, currentIndex) => currentIndex !== index));
                        setStatus("project-deleted");
                      } catch (error) {
                        console.error(error);
                        setStatus("project-delete-error");
                      }
                    }}
                    className="focus-ring inline-flex items-center gap-2 rounded-md border border-red-300 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>

                {project.image ? (
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <img src={project.image} alt={project.imageAlt || `${project.title} preview`} className="h-24 w-40 rounded-md border border-ink/10 bg-white object-cover object-top" />
                    <a href={project.image} target="_blank" rel="noreferrer" className="text-sm font-bold text-copper underline underline-offset-4">Open current image</a>
                  </div>
                ) : null}

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <TextInput label="Project title" value={project.title} onChange={(title) => updateProject(index, { ...project, title })} />
                  <TextInput label="Category" value={project.category} onChange={(category) => updateProject(index, { ...project, category })} />
                  <TextInput label="GitHub URL" value={project.github} onChange={(github) => updateProject(index, { ...project, github })} />
                  <TextInput label="Live website URL" value={project.live} onChange={(live) => updateProject(index, { ...project, live })} />
                  <TextInput label="Case study path (optional)" value={project.caseStudy} onChange={(caseStudy) => updateProject(index, { ...project, caseStudy })} />
                  <TextInput label="Image URL" value={project.image} onChange={(image) => updateProject(index, { ...project, image })} />
                  <TextInput label="Image alt text" value={project.imageAlt} onChange={(imageAlt) => updateProject(index, { ...project, imageAlt })} />
                  <TextInput label="Technologies (comma separated)" value={(project.stack || []).join(", ")} onChange={(stack) => updateProject(index, { ...project, stack: stack.split(",").map((item) => item.trim()).filter(Boolean) })} />
                </div>

                <label className="mt-4 grid gap-2 text-sm font-bold text-ink">
                  Project description
                  <textarea
                    rows={4}
                    value={project.description || ""}
                    onChange={(event) => updateProject(index, { ...project, description: event.target.value })}
                    className="focus-ring min-h-28 rounded-md border border-ink/20 bg-white p-3 text-sm font-medium text-ink"
                  />
                </label>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-ink">
                    <input
                      type="checkbox"
                      checked={Boolean(project.featured)}
                      onChange={(event) => updateProject(index, { ...project, featured: event.target.checked })}
                      className="h-4 w-4 accent-[#a94f31]"
                    />
                    Feature on homepage
                  </label>
                  <label className="grid gap-1 text-sm font-bold text-ink">
                    Visibility
                    <select
                      value={project.status || "published"}
                      onChange={(event) => updateProject(index, { ...project, status: event.target.value })}
                      className="focus-ring min-h-10 rounded-md border border-ink/20 bg-white px-3 text-sm text-ink"
                    >
                      <option value="draft">Draft — hidden publicly</option>
                      <option value="published">Published — visible publicly</option>
                    </select>
                  </label>
                  <label className="grid gap-1 text-sm font-bold text-ink">
                    Display order
                    <input
                      type="number"
                      min="1"
                      value={project.rank ?? index + 1}
                      onChange={(event) => updateProject(index, { ...project, rank: Number(event.target.value) })}
                      className="focus-ring min-h-10 w-24 rounded-md border border-ink/20 bg-white px-3 text-sm text-ink"
                    />
                  </label>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-4">
                  <label className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-md border border-ink/20 bg-white px-3 py-2 text-sm font-bold text-ink hover:border-copper">
                    <ImagePlus size={16} />
                    {uploadingIndex === index ? "Uploading image..." : "Upload screenshot"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="sr-only"
                      disabled={uploadingIndex !== null}
                      onChange={async (event) => {
                        const file = event.target.files?.[0];
                        event.target.value = "";
                        if (!file) return;
                        setUploadingIndex(index);
                        try {
                          const image = await uploadProjectImage(file, project.id || `new-project-${index}`);
                          updateProject(index, { ...project, image });
                          setStatus("image-uploaded");
                        } catch (error) {
                          console.error(error);
                          window.alert(error.message || "Image upload failed. Check Firebase Storage configuration and rules.");
                        } finally {
                          setUploadingIndex(null);
                        }
                      }}
                    />
                  </label>
                  <span className="text-xs font-medium text-ink/60">PNG, JPG, WEBP or GIF · maximum 5 MB</span>
                </div>
              </article>
            ))}
          </div>

          {status === "loading" ? <p className="mt-4 text-sm font-bold text-moss">Loading Firestore data...</p> : null}
          {status === "load-error" ? <p className="mt-4 text-sm font-bold text-copper">Could not load Firestore data.</p> : null}
          {status === "saved" ? <p className="mt-4 text-sm font-bold text-moss">Profile and project changes saved successfully.</p> : null}
          {status === "save-error" ? <p className="mt-4 text-sm font-bold text-copper">Save failed. Check Firestore rules and your connection.</p> : null}
          {status === "project-deleted" ? <p className="mt-4 text-sm font-bold text-moss">Project deleted.</p> : null}
          {status === "project-delete-error" ? <p className="mt-4 text-sm font-bold text-copper">Could not delete project. Check Firestore rules.</p> : null}
          {status === "image-uploaded" ? <p className="mt-4 text-sm font-bold text-moss">Image uploaded. Save your changes to publish the image URL.</p> : null}
          <div className="mt-6 flex justify-end">
            <button type="submit" disabled={status === "saving" || uploadingIndex !== null} className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-2 text-sm font-bold text-white hover:bg-moss disabled:cursor-not-allowed disabled:opacity-50">
              <Save size={16} />
              {status === "saving" ? "Saving changes..." : "Save profile and projects"}
            </button>
          </div>
        </section>
      </form>

      <div className="section-shell mt-6 grid gap-6">
        <AdminContentManager />
        <AdminChatInbox />
      </div>
    </main>
  );

  function updateProject(index, nextProject) {
    setProjects((current) => current.map((project, currentIndex) => (currentIndex === index ? nextProject : project)));
  }
}

function TextInput({ label, value, onChange, className = "" }) {
  return (
    <label className={`grid gap-2 text-sm font-bold ${className}`}>
      {label}
      <input
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring min-h-12 rounded-md border border-ink/10 bg-white px-3"
      />
    </label>
  );
}
