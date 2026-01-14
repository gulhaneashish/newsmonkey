import { useState, useEffect } from "react";

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  const addBookmark = (article) => {
    const updated = [...bookmarks, article];
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };

  const removeBookmark = (url) => {
    const updated = bookmarks.filter(a => a.url !== url);
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };
  const isBookmarked = (url) => bookmarks.some(a => a.url === url);
  return { bookmarks, addBookmark, removeBookmark, isBookmarked };
}
