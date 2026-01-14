import { useEffect, useState, useCallback } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsCard from "../components/NewsCard";

export default function TrendingPage({ setProgress }) {

  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const pageSize = 8;

  const getTrending = useCallback(async (pageNo = 1, append = false) => {
    try {
      setProgress && setProgress(30);

       const url = `https://newsapi.org/v2/top-headlines?country=us&sortBy=popularity&apiKey=${import.meta.env.VITE_NEWS_API}&page=${pageNo}&pageSize=${pageSize}`;

      //const url = `https://gnews.io/api/v4/top-headlines?country=us&sortBy=popularity&apiKey=${import.meta.env.VITE_NEWS_API}&page=${pageNo}&pageSize=${pageSize}`;
      const res = await fetch(url);
      const data = await res.json();

      const newArticles = Array.isArray(data.articles) ? data.articles : [];

      setArticles(prev => append ? [...prev, ...newArticles] : newArticles);

      setTotal(data.totalResults || 0);

      setProgress && setProgress(100);
    } catch (err) {
      console.error(err);
    }
  }, [setProgress]);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    getTrending(1);
  }, [getTrending]);

  return (
    <div className="container mt-4">

      <h2 className="page-title">
         Trending News
      </h2>
      <div className="subtitle-bar mb-3"></div>

      <InfiniteScroll
        dataLength={articles.length}
        next={() => {
          getTrending(page + 1, true);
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
