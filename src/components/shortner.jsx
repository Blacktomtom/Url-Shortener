import React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { linkService } from "../services/link.service";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Edit } from "lucide-react";
import { Trash } from "lucide-react";
import { Link } from "react-router-dom";

export default function Shortner({ user }) {
  const [loadingAll, setLoadingAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [original_url, setOriginalUrl] = useState("");
  const [view, setView] = useState("create");
  const [edit_url, setEditUrl] = useState("");
  const [editId, setEditId] = useState(null);
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    getUrls();
  }, []);

  async function getUrls() {
    setLoadingAll(true);
    try {
      const res = await linkService.getAll();
      setUrls(res.data.links);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoadingAll(false);
    }
  }

  async function shortenUrl(e) {
    e.preventDefault();

    try {
      if (!original_url.trim()) return toast.error("Please enter a URL");

      setLoading(true);

      const res = await linkService.shortenUrl({ original_url });

      setOriginalUrl("");
      toast.success(res.message);
      setUrls((prev) => [res.data.link, ...prev]);
      // urls.push(res.data.link);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateUrl(e) {
    e.preventDefault();

    try {
      if (!edit_url.trim()) return toast.error("Please enter a URL");

      setLoading(true);

      const res = await linkService.updateUrl(
        { original_url: edit_url },
        editId,
      );

      setEditUrl("");
      setEditId(null);
      setView("create");
      toast.success(res.message);

      setUrls((prev) => {
        const index = prev.findIndex((x) => x.id === editId);

        const oldArr = [...prev];

        if (index !== -1) {
          oldArr[index] = res.data.link;
        }

        return oldArr;
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteUrl(url) {
    if (
      confirm(`Are you sure you want to delete this url: ${url.original_url}`)
    ) {
      try {
        setDeleting(true);

        const res = await linkService.deleteUrl(url.id);

        toast.success(res.message);

        setUrls((prev) => prev.filter((x) => x.id !== url.id));
      } catch (error) {
        toast.error(error.message);
      } finally {
        setDeleting(false);
      }
    }
  }

  return (
    <main className="dashboard-layout">
      <div className="container">
        <section
          className="card"
          style={{
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              backgroundColor: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "700",
              fontSize: "1.25rem",
              color: "#ffffff",
            }}
          >
            {user.name.charAt(0)}
          </div>
          <div>
            <h2
              style={{
                fontSize: "1.25rem",
                fontWeight: "700",
                marginBottom: "0.25rem",
              }}
            >
              {user.name}
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
              {user.email}
            </p>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <span
              style={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                display: "block",
              }}
            >
              Total Links Saved
            </span>
            <span
              style={{
                fontSize: "1.75rem",
                fontWeight: "700",
                color: "var(--accent)",
              }}
            >
              {urls.length}
            </span>
          </div>
        </section>

        <section className="shortener-section card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2>{view === "create" ? "Shorten your URL" : "Edit your URL"}</h2>

            {view === "edit" && (
              <button
                type="button"
                onClick={() => {
                  setEditUrl("");
                  setEditId(null);
                  setView("create");
                }}
                style={{ backgroundColor: "#ef4444" }}
                className="btn"
              >
                {loading ? <Loader2 className="animate-spin" /> : "Cancel"}
              </button>
            )}
          </div>

          <form
            onSubmit={view === "create" ? shortenUrl : updateUrl}
            className="shortener-form"
          >
            <div className="form-group">
              {view === "create" ? (
                <input
                  type="url"
                  className="form-input"
                  placeholder="Paste your long link here (e.g., https://example.com/deep/path)"
                  value={original_url}
                  onChange={(e) => setOriginalUrl(e.target.value)}
                />
              ) : (
                <input
                  type="url"
                  className="form-input"
                  placeholder="Paste your long link here (e.g., https://example.com/deep/path)"
                  value={edit_url}
                  onChange={(e) => setEditUrl(e.target.value)}
                />
              )}
            </div>
            <button type="submit" className="btn">
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : view === "create" ? (
                "Shorten URL"
              ) : (
                "Update URL"
              )}
            </button>
          </form>
        </section>

        <section className="links-list-section">
          <h2 className="table-section-header">Your Shortened Links</h2>

          {loadingAll ? (
            <div className="card empty-state">
              <h3>Loading your urls</h3>
              <Loader2 className="animate-spin" />
            </div>
          ) : urls.length === 0 ? (
            <div className="card empty-state">
              <h3>No links found</h3>
              <p>
                Paste a long URL above to generate your first link shortcut.
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="url-table">
                <thead>
                  <tr>
                    <th>Original URL</th>
                    <th>Shortened Link</th>
                    <th>Created</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {urls.map((url) => (
                    <tr key={url.id}>
                      <td className="col-original" title={url.original_url}>
                        <Link to={`/user/link/${url.short_code}`}>
                          {url.original_url}
                        </Link>
                        <a
                          href={url.original_url}
                          target="_blank"
                          rel="noreferrer"
                        ></a>
                      </td>
                      <td className="col-short">
                        <a
                          href={`https://nest-url-shortner-production.up.railway.app/r/${url.short_code}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {url.short_url}
                        </a>
                      </td>

                      <td className="col-date">
                        {new Date(url.created_at).toLocaleDateString(
                          undefined,
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </td>

                      <td style={{ display: "flex", columnGap: "5px" }}>
                        <button
                          className="action-btn"
                          style={{ backgroundColor: "#4f46e5" }}
                          onClick={() => {
                            setEditUrl(url.original_url);
                            setEditId(url.id);
                            setView("edit");
                          }}
                        >
                          <Edit size={20} color="#fff" />
                        </button>

                        <button
                          onClick={() => deleteUrl(url)}
                          className="action-btn"
                          style={{ backgroundColor: "#ef4444" }}
                        >
                          {deleting ? (
                            <Loader2
                              className="animate-spin"
                              color="#fff"
                              size={20}
                            />
                          ) : (
                            <Trash color="#fff" size={20} />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
