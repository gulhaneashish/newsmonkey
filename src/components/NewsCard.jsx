import { useBookmarks } from "../hooks/useBookmarks";
import { useNavigate } from "react-router-dom";

export default function NewsCard({title,desc,url, img,author,date,source}) {
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  const navigate = useNavigate();

  const safeText = (text = "") =>
    typeof text === "string" ? text.trim() : "";

  const limitWords = (text, count) =>
    safeText(text).split(/\s+/).slice(0, count).join(" ");

  const shortTitle = limitWords(title, 15);
  const shortDesc = limitWords(desc, 35);

  const article = { title, desc, url, img, author, date, source };

  const openDetails = () => {
    navigate("/article", { state: article });
  };

  return (
    <div className="card news-card">

      {source && <span className="source-badge">{source}</span>}

      <img
        src={img || "/no-image.png"}
        className="news-img"
        alt={shortTitle || "news"}
        onError={(e) => (e.target.src = "/no-image.png")}
      />

      <div className="card-body d-flex flex-column">

        <h5 className="card-title">
          {shortTitle || "No title available"}
        </h5>

        <p className="card-text">
          {shortDesc || "No description available"}
        </p>

        <p className="card-text">
          By <b>{author || "Unknown"}</b>{" "}
          {date && `on ${new Date(date).toDateString()}`}
        </p>

        <div className="d-flex gap-2 mt-auto">

          <button
            className="btn btn-primary btn-sm"
            onClick={openDetails}>
            Read More
          </button>

          {isBookmarked(url) ? (
            <button
              className="btn btn-danger btn-sm"
              onClick={() => removeBookmark(url)}>
              Remove
            </button>
          ) : (
            <button
              className="btn btn-success btn-sm"
              onClick={() => addBookmark(article)}>
              Bookmark
            </button>
          )}

        </div>
      </div>
    </div>
  );
}
