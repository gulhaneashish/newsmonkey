import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-links">
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} News Monkey
      </p>
    </footer>
  );
}
