import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsCard from "../components/NewsCard";

export default function SearchResults({ setProgress }) {

  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const pageSize = 8;

 
  const [params] = useSearchParams();
  const keyword = params.get("q") || "";

  const searchNews = useCallback(async (pageNo = 1, append = false) => {

    if (!keyword) return;

    try {
      setProgress && setProgress(30);

      const url = `https://newsapi.org/v2/everything?q=${keyword}&apiKey=${
        import.meta.env.VITE_NEWS_API
      }&page=${pageNo}&pageSize=${pageSize}`;

      const res = await fetch(url);
      const data = await res.json();

      const newArticles = Array.isArray(data.articles) ? data.articles : [];

      setArticles(prev =>
        append ? [...prev, ...newArticles] : newArticles
      );

      setTotal(data.totalResults || 0);

      setProgress && setProgress(100);

    } catch (err) {
      console.error(err);
    }

  }, [keyword, setProgress]);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    searchNews(1);
  }, [keyword, searchNews]);

  return (
    <div className="container mt-3">

      <h2 className="page-title">
         Results for: <span style={{ color: "#7dd3fc" }}>{keyword}</span>
      </h2>

      <div className="subtitle-bar mb-3"></div>

      {!keyword && <h4>Start typing in search box…</h4>}

      <InfiniteScroll
        dataLength={articles.length}
        next={() => {
          searchNews(page + 1, true);
          setPage(prev => prev + 1);
        }}
        hasMore={articles.length < total}
        loader={<h5>Loading…</h5>}
      >
        <div className="row g-4">

          {articles.map((news, i) => (
            <div className="col-12 col-sm-6 col-lg-3" key={i}>
              <NewsCard
                title={news?.title}
                desc={news?.description}
                url={news?.url}
                img={news?.urlToImage}
                author={news?.author}
                date={news?.publishedAt}
                source={news?.source?.name}
              />
            </div>
          ))}

        </div>
      </InfiniteScroll>

    </div>
  );
}
