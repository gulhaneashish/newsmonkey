import { useEffect, useState } from "react";

export default function BreakingNewsBar() {

  const [headlines, setHeadlines] = useState([]);

  async function fetchBreaking() {
    try {
      const url = `https://newsapi.org/v2/top-headlines?country=us&pageSize=5&apiKey=${
        import.meta.env.VITE_NEWS_API
      }`;
    

      //const url = `https://gnews.io/api/v4/top-headlines?country=us&max=5&apikey=${ import.meta.env.VITE_NEWS_API}`;
      const res = await fetch(url);
      const data = await res.json();

      setHeadlines(data.articles || []);

    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchBreaking();
    const id = setInterval(fetchBreaking, 60000);
    return () => clearInterval(id);
  }, []);

  if (!headlines.length) return null;

  return (
    <div className="breaking-bar">
      <span className="breaking-badge">🔴 Breaking News</span>

      <marquee className="breaking-text">
        {headlines.map((a, i) => (
          <span key={i} style={{ marginRight: "40px" }}>
            {a.title}
          </span>
        ))}
      </marquee>
    </div>
  );
}
