"use client";

import { useEffect, useState } from "react";
import { deleteLead, deletePost, getLeads, getPosts, getSeoSettings, savePost, saveSeoSettings, updateLeadStatus } from "@/lib/firestore-service";
import { FileText, Inbox, Search, Plus, Save, Trash2 } from "lucide-react";

const emptyPost = { title: "", slug: "", excerpt: "", content: "", category: "Engineering", tags: [], author: "Elvis Bitolo", coverImage: "", coverImageAlt: "", seoTitle: "", seoDescription: "", featured: false, status: "draft" };

export default function AdminContentManager() {
  const [tab, setTab] = useState("posts");
  const [posts, setPosts] = useState([]);
  const [leads, setLeads] = useState([]);
  const [seo, setSeo] = useState({ title: "", description: "", ogImage: "", canonicalUrl: "" });
  const [post, setPost] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  async function refresh() {
    const [nextPosts, nextLeads, nextSeo] = await Promise.all([getPosts(), getLeads(), getSeoSettings()]);
    setPosts(nextPosts);
    setLeads(nextLeads);
    setSeo((current) => ({ ...current, ...nextSeo }));
  }

  useEffect(() => {
    refresh().catch((error) => {
      console.error(error);
      setNotice("Could not load CMS content. Check Firestore permissions.");
    });
  }, []);

  async function saveCurrentPost(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await savePost(post);
      setPost(null);
      await refresh();
      setNotice("Article saved.");
    } catch (error) {
      setNotice(error.message || "Could not save article.");
    } finally {
      setBusy(false);
    }
  }

  async function saveSeo(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await saveSeoSettings(seo);
      setNotice("SEO settings saved.");
    } catch (error) {
      setNotice(error.message || "Could not save SEO settings.");
    } finally {
      setBusy(false);
    }
  }

  const tabs = [
    { id: "posts", label: "Blog", icon: FileText },
    { id: "leads", label: "Enquiries", icon: Inbox },
    { id: "seo", label: "SEO", icon: Search }
  ];

  return (
    <section className="rounded-md border border-ink/10 bg-white p-5 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black">Content & enquiries</h2>
          <p className="mt-1 text-sm text-ink/65">Manage articles, client enquiries and search metadata.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" onClick={() => { setTab(id); setPost(null); }}
              className={`focus-ring inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-bold ${tab === id ? "bg-ink text-white" : "border border-ink/15 bg-white text-ink hover:bg-paper"}`}>
              <Icon size={16}/>{label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-md bg-paper p-4"><p className="text-xs font-bold uppercase tracking-wide text-ink/55">Articles</p><p className="mt-1 text-2xl font-black">{posts.length}</p><p className="text-xs text-ink/60">{posts.filter((item) => item.status === "published").length} published</p></div>
        <div className="rounded-md bg-paper p-4"><p className="text-xs font-bold uppercase tracking-wide text-ink/55">Enquiries</p><p className="mt-1 text-2xl font-black">{leads.length}</p><p className="text-xs text-ink/60">{leads.filter((item) => item.status === "new").length} new</p></div>
        <div className="rounded-md bg-paper p-4"><p className="text-xs font-bold uppercase tracking-wide text-ink/55">SEO settings</p><p className="mt-1 text-2xl font-black">{seo.title ? "Configured" : "Not set"}</p><p className="text-xs text-ink/60">Stored CMS defaults</p></div>
      </div>
      {notice ? <p role="status" className="mt-4 rounded-md bg-moss/10 px-3 py-2 text-sm font-semibold text-moss">{notice}</p> : null}

      {tab === "posts" ? (
        <div className="mt-5">
          {post ? (
            <form onSubmit={saveCurrentPost} className="grid gap-4">
              <label className="grid gap-1 text-sm font-bold">Title
                <input required value={post.title} onChange={(e) => setPost({ ...post, title: e.target.value })} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/>
              </label>
              <label className="grid gap-1 text-sm font-bold">URL slug
                <input value={post.slug} onChange={(e) => setPost({ ...post, slug: e.target.value })} placeholder="generated-from-title" className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/>
              </label>
              <label className="grid gap-1 text-sm font-bold">Excerpt
                <textarea rows={2} value={post.excerpt || ""} onChange={(e) => setPost({ ...post, excerpt: e.target.value })} className="rounded-md border border-ink/20 bg-white p-3 text-ink"/>
              </label>
              <div className="grid gap-4 sm:grid-cols-2">\n                <label className="grid gap-1 text-sm font-bold">Category<input value={post.category || ""} onChange={(e) => setPost({ ...post, category: e.target.value })} placeholder="JavaScript, Full-stack, Cloud..." className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/></label>\n                <label className="grid gap-1 text-sm font-bold">Author<input value={post.author || "Elvis Bitolo"} onChange={(e) => setPost({ ...post, author: e.target.value })} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/></label>\n                <label className="grid gap-1 text-sm font-bold sm:col-span-2">Cover image URL<input type="url" value={post.coverImage || ""} onChange={(e) => setPost({ ...post, coverImage: e.target.value })} placeholder="https://..." className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/></label>\n                <label className="grid gap-1 text-sm font-bold sm:col-span-2">Cover image alt text<input value={post.coverImageAlt || ""} onChange={(e) => setPost({ ...post, coverImageAlt: e.target.value })} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/></label>\n              </div>\n              <label className="grid gap-1 text-sm font-bold">Article content (plain text / Markdown)
                <textarea required rows={14} value={post.content} onChange={(e) => setPost({ ...post, content: e.target.value })} className="rounded-md border border-ink/20 bg-white p-3 font-mono text-sm text-ink"/>
              </label>
              <label className="grid gap-1 text-sm font-bold">Tags (comma separated)
                <input value={(post.tags || []).join(", ")} onChange={(e) => setPost({ ...post, tags: e.target.value.split(",").map((tag) => tag.trim()).filter(Boolean) })} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/>
              </label>
              <div className="grid gap-4 sm:grid-cols-2">\n                <label className="grid gap-1 text-sm font-bold">SEO title<input value={post.seoTitle || ""} onChange={(e) => setPost({ ...post, seoTitle: e.target.value })} maxLength={70} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/></label>\n                <label className="grid gap-1 text-sm font-bold">SEO description<textarea rows={2} value={post.seoDescription || ""} onChange={(e) => setPost({ ...post, seoDescription: e.target.value })} maxLength={160} className="rounded-md border border-ink/20 bg-white p-3 text-ink"/></label>\n              </div>\n              <label className="inline-flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={Boolean(post.featured)} onChange={(e) => setPost({ ...post, featured: e.target.checked })} className="h-4 w-4 accent-[#a94f31]"/>Feature this article in the journal</label>\n              <label className="grid gap-1 text-sm font-bold">Publishing status
                <select value={post.status || "draft"} onChange={(e) => setPost({ ...post, status: e.target.value })} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink">
                  <option value="draft">Draft</option><option value="published">Published</option>
                </select>
              </label>
              <div className="flex flex-wrap gap-2">
                <button disabled={busy} className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 font-bold text-white disabled:opacity-50"><Save size={16}/>Save article</button>
                <button type="button" onClick={() => setPost(null)} className="rounded-md border border-ink/20 px-4 py-2 font-bold text-ink">Cancel</button>
              </div>
            </form>
          ) : (
            <>
              <div className="mb-4 flex justify-end">
                <button type="button" onClick={() => setPost({ ...emptyPost })} className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-bold text-white"><Plus size={16}/>New article</button>
              </div>
              <div className="grid gap-3">
                {posts.length === 0 ? <p className="rounded-md bg-paper p-4 text-sm text-ink/65">No articles yet. Create your first draft.</p> : posts.map((item) => (
                  <article key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-ink/10 p-4">
                    <div className="min-w-0">
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-xs text-ink/60">/{item.slug} · {item.category || "Engineering"} · {item.status || "draft"}{item.featured ? " · Featured" : ""}</p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setPost(item)} className="rounded-md border border-ink/20 px-3 py-2 text-sm font-bold">Edit</button>
                      <button type="button" onClick={async () => { if (!window.confirm(`Delete “${item.title}”?`)) return; await deletePost(item.id); await refresh(); }} aria-label="Delete article" className="rounded-md border border-red-200 p-2 text-red-700"><Trash2 size={16}/></button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      ) : null}

      {tab === "leads" ? (
        <div className="mt-5 grid gap-3">
          {leads.length === 0 ? <p className="rounded-md bg-paper p-4 text-sm text-ink/65">No client enquiries received yet.</p> : leads.map((lead) => (
            <article key={lead.id} className="rounded-md border border-ink/10 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold">{lead.name || "Unnamed enquiry"}</h3>
                  <p className="text-sm text-ink/65">{lead.email} {lead.phone ? `· ${lead.phone}` : ""}</p>
                  <p className="mt-1 text-xs text-copper">{lead.interest || "General enquiry"}</p>
                </div>
                <div className="flex gap-2">
                  <select aria-label="Enquiry status" value={lead.status || "new"} onChange={async (e) => { await updateLeadStatus(lead.id, e.target.value); await refresh(); }} className="rounded-md border border-ink/20 bg-white px-2 py-1 text-sm text-ink">
                    <option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option>
                  </select>
                  <button type="button" onClick={async () => { if (!window.confirm("Delete this enquiry?")) return; await deleteLead(lead.id); await refresh(); }} aria-label="Delete enquiry" className="rounded-md border border-red-200 p-2 text-red-700"><Trash2 size={15}/></button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-ink/80">{lead.message}</p>
            </article>
          ))}
        </div>
      ) : null}

      {tab === "seo" ? (
        <form onSubmit={saveSeo} className="mt-5 grid gap-4">
          {[
            ["title", "Default page title"],
            ["description", "Default meta description"],
            ["ogImage", "Open Graph image URL"],
            ["canonicalUrl", "Canonical URL"]
          ].map(([key, label]) => (
            <label key={key} className="grid gap-1 text-sm font-bold">{label}
              <input value={seo[key] || ""} onChange={(e) => setSeo({ ...seo, [key]: e.target.value })} className="min-h-11 rounded-md border border-ink/20 bg-white px-3 text-ink"/>
            </label>
          ))}
          <p className="text-xs text-ink/60">These values control the portfolio's default title, description, canonical URL and social preview. Changes are reflected in generated page metadata after the cache refreshes (up to 5 minutes). Blog articles can define their own metadata separately in a future enhancement.</p>
          <div><button disabled={busy} className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-bold text-white disabled:opacity-50"><Save size={16}/>Save SEO settings</button></div>
        </form>
      ) : null}
    </section>
  );
}
