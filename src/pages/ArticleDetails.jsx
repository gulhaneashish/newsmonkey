import { useLocation, useNavigate } from "react-router-dom";
import { useBookmarks } from "../hooks/useBookmarks";

export default function ArticleDetails() {

  const { state } = useLocation();
  const navigate = useNavigate();
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  if (!state) return <h2>No article selected.</h2>;

  const { title, desc, url, img, author, date, source } = state;

  return (
    <div className="container mt-4">

      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="card p-3" style={{ background: "rgba(15, 23, 42, 0.8)" }}>

        <span className="source-badge">{source}</span>

        <img
          src={img || "/no-image.png"}
          alt={title}
          className="img-fluid rounded mb-3"
          onError={e => e.target.src = "/no-image.png"}
        />

        <h2 className="mb-2">{title}</h2>

        <p className="text-muted">
          By <b>{author || "Unknown"}</b> on {new Date(date).toDateString()}
        </p>

        <p style={{ fontSize: "1rem", lineHeight: "1.6" }}>
          {desc || "No description available for this article."}
        </p>

        <div className="d-flex gap-2 mt-3">

          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Open Original Article
          </a>

          {isBookmarked(url) ? (
            <button
              className="btn btn-danger"
              onClick={() => removeBookmark(url)}
            >
              Remove Bookmark
            </button>
          ) : (
            <button
              className="btn btn-success"
              onClick={() =>
                addBookmark({ title, desc, url, img, author, date, source })
              }
            >
              Bookmark
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
