import { Link } from "react-router-dom";
import { Brand } from "./ui/atomic/shared";
import { Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" aria-label="atomic home">
          <Brand />
        </Link>
        <p>© 2025 atomic. All rights reserved.</p>
        <span className="footer-note">
          <Code2 size={14} /> Built for the love of building.
        </span>
      </div>
    </footer>
  );
}