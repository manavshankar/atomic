import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Layers,
  LoaderCircle,
  MousePointer2,
  Navigation,
  ToggleRight,
  TextCursorInput,
  GitBranchIcon,
  HandshakeIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Category, LikeBody, UIComponent } from "@/types";
import ComponentCard from "@/components/ComponentCard";

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        a<span>✳</span>
      </span>
      atomic<span className="brand-dot">.</span>
    </span>
  );
}

export function Footer() {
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

export function ComponentGrid({ items, onLike }: { items: UIComponent[], onLike?: (body: LikeBody) => void; }) {
  return (
    <div className="component-grid">
      {items.map((c) => (
        <ComponentCard
          key={c._id}
          id={c._id}
          title={c.title}
          html={c.html}
          css={c.css}
          js={c.js}
          category={c.category}
          author={c.author}
          likes={c.likes}
          liked={c.liked}
          views={c.views}
          onLike={onLike}
        />
      ))}
    </div>
  );
}

export function CategoryIcon({ id, size = 22 }: { id: string; size?: number }) {
  const icons: Record<string, typeof Layers> = {
    cards: Layers,
    loaders: LoaderCircle,
    buttons: MousePointer2,
    navigation: Navigation,
    toggles: ToggleRight,
    forms: TextCursorInput,
  };
  const Icon = icons[id] ?? Layers;
  return <Icon size={size} />;
}
export function CategoryCard({
  category,
  expanded = false,
}: {
  category: Category;
  expanded?: boolean;
}) {
  return (
    <Link
      to={`/components?category=${category._id}`}
      className={`category-card${expanded ? " expanded" : ""}`}
    >
      <div className="category-top">
        <span className="category-icon">
          <CategoryIcon id={category.name.toLowerCase()} />
        </span>
        <ArrowUpRight className="category-arrow" size={18} />
      </div>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      {expanded && (
        <span className="category-browse">
          Browse <ArrowRight size={15} />
        </span>
      )}
    </Link>
  );
}
export function PageHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="page-heading">
      <span className="eyebrow">
        {eyebrow}
      </span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}
export function SocialButtons() {
  return (
    <div className="social-buttons">
      <Button asChild variant="outline">
        <a href="https://github.com/manavshankar" target="_blank" rel="noreferrer">
          <GitBranchIcon />
          GitHub <ArrowUpRight />
        </a>
      </Button>
      <Button asChild variant="outline">
        <a href="https://www.linkedin.com/in/manav-shankar-397899256/" target="_blank" rel="noreferrer">
          <HandshakeIcon/>
          LinkedIn <ArrowUpRight />
        </a>
      </Button>
    </div>
  );
}

