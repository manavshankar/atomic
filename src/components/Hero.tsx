import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-content">
          <span className="hero-badge">
            <span className="status-dot" />A little inspiration. A lot of possibility.
            <ArrowRight size={13} />
          </span>
          <h1>
            Discover Beautiful
            <br />
            <span>UI Components</span>
            <span className="heading-star" aria-hidden="true">
              ✳
            </span>
          </h1>
          <p>
            Open-source CSS, HTML, and JavaScript snippets you can
            <br className="desktop-break" /> copy and paste into your projects.
          </p>
          <div className="hero-buttons">
            <Button asChild size="lg">
              <Link to="/components">
                Browse Components <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/create">
                <Plus />
                Create Your Own
              </Link>
            </Button>
          </div>
          <div className="hero-footnotes">
            <span>
              <Code2 />
              Copy. Paste. Create.
            </span>
            <i />
            <span>
              <Heart />
              Made by the community
            </span>
            <i />
            <span>
              <Globe />
              Free & open source
            </span>
          </div>
        </div>
      </section>
};

export default Hero;