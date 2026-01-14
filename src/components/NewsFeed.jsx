import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import NewsCard from "./NewsCard";
import SkeletonCard from "./SkeletonCard";

export default function NewsFeed({ category, query, setProgress }) {

 
  const params = useParams();
  const activeCategory = category || params.cat || "general";

  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const pageSize = 8;

  const getNews = useCallback(async (pageNo = 1, append = false) => {
    try {
      setLoading(true);
      setProgress && setProgress(30);

      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${
  activeCategory
}&q=${query || ""}&apiKey=${
  import.meta.env.VITE_NEWS_API
}&page=${pageNo}&pageSize=${pageSize}`;

//const url = `https://gnews.io/api/v4/top-headlines?category=${activeCategory}&lang=en&country=us&max=${pageNo}&pageSize=${pageSize}&apikey=${ import.meta.env.VITE_NEWS_API}`;


      const res = await fetch(url);
      const data = await res.json();

      const newArticles = Array.isArray(data.articles) ? data.articles : [];

      setArticles(prev =>
        append ? [...prev, ...newArticles] : newArticles
      );

      setTotal(data.totalResults || 0);

      setLoading(false);
      setProgress && setProgress(100);

    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  }, [activeCategory, query, setProgress]);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    getNews(1);
  }, [getNews]);

  return (
    <div className="container mt-4">

      <h2 className="page-title">
         {activeCategory.toUpperCase()} News
      </h2>
      <div className="subtitle-bar mb-3"></div>

      <InfiniteScroll
        dataLength={articles.length}
        next={() => {
          getNews(page + 1, true);
          setPage(prev => prev + 1);
        }}
        hasMore={articles.length < total}
        loader={<></>} 
      >
        <div className="row g-4">
          {loading &&
            Array.from({ length: 8 }).map((_, i) => (
              <div className="col-12 col-sm-6 col-lg-3" key={i}>
                <SkeletonCard />
              </div>
            ))
          }
          {!loading &&
            articles.map((news, i) => (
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
            ))
          }
        </div>
      </InfiniteScroll>
    </div>
  );
}
