import { useBookmarks } from "../hooks/useBookmarks";
import NewsCard from "../components/NewsCard";

export default function BookmarksPage() {

  const { bookmarks } = useBookmarks();

  return (
    <div className="container mt-4">

      <h2 className="page-title"> Bookmarked Articles</h2>
      <div className="subtitle-bar mb-3"></div>

      {bookmarks.length === 0 && (
        <h5>No bookmarks yet.</h5>
      )}

      <div className="row g-4">
        {bookmarks.map((news, i) => (
          <div className="col-12 col-sm-6 col-lg-3" key={i}>
            <NewsCard {...news} />
          </div>
        ))}
      </div>

    </div>
  );
}
