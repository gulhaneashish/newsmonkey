export default function About() {
  return (
    <div className="static-page about-page">

      <div className="about-hero">
        <h1>📰 News Monkey</h1>
        <p className="about-tagline">
          Smart. Fast. Reliable news — all in one place.
        </p>
      </div>

      <div className="about-section">
        <h3>What is News Monkey?</h3>
        <p>
          News Monkey is a modern news aggregation platform designed to
          deliver clean, fast, and relevant news from trusted sources
          around the world.
        </p>
      </div>

      <div className="about-section">
        <h3>Why News Monkey?</h3>
        <ul>
          <li>⚡ Fast and lightweight experience</li>
          <li>🧭 Category-based and trending news</li>
          <li>⭐ Bookmarks and personalized feeds</li>
          <li>🌙 Dark mode for comfortable reading</li>
        </ul>
      </div>

      <div className="about-section">
        <h3>Technology</h3>
        <p>
          Built using <b>React</b>, modern hooks, and clean UI principles,
          with a strong focus on performance, readability, and usability.
        </p>
      </div>

      <div className="about-footer">
        <p>
          Built with ❤️ for readers who value clarity over clutter.
        </p>
      </div>

    </div>
  );
}
