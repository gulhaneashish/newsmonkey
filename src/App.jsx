import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import NewsFeed from "./components/NewsFeed";
import LoadingBar from "react-top-loading-bar";
import BreakingNewsBar from "./components/BreakingNewsBar";
import ProtectedRoute from "./components/ProtectedRoute";

import BookmarksPage from "./pages/BookmarksPage";
import ArticleDetails from "./pages/ArticleDetails";
import TrendingPage from "./pages/TrendingPage";
import SearchResults from "./pages/SearchResults";

import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  const [progress, setProgress] = useState(0);
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <BrowserRouter>
      <div className={dark ? "dark" : ""}>
        <LoadingBar color="#f11946" progress={progress} />

        <Routes>
         
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

         
          <Route
            path="/*"
            element={
              <>
                <Sidebar
                  dark={dark}
                  setDark={setDark}
                  setQuery={setQuery}
                  collapsed={collapsed}
                  setCollapsed={setCollapsed}
                />

                <div className={`content-area ${collapsed ? "collapsed" : ""}`}>
                  <BreakingNewsBar />

                  <Routes>
                    <Route
                      path="/"
                      element={
                        <NewsFeed
                          category="general"
                          query={query}
                          setProgress={setProgress}
                        />
                      }
                    />

                    <Route
                      path="/category/:cat"
                      element={
                        <NewsFeed
                          query={query}
                          setProgress={setProgress}
                        />
                      }
                    />

                    <Route
                      path="/trending"
                      element={<TrendingPage setProgress={setProgress} />}
                    />

                    <Route path="/article" element={<ArticleDetails />} />

                    <Route
                      path="/search"
                      element={<SearchResults setProgress={setProgress} />}
                    />

                    <Route
                      path="/bookmarks"
                      element={
                        <ProtectedRoute>
                          <BookmarksPage />
                        </ProtectedRoute>
                      }
                    />

                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                  </Routes>

                  <Footer />
                </div>
              </>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
