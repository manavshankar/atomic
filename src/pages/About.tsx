import { Users, Code2, Globe, RefreshCw, Check, ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading, SocialButtons } from "@/components/ui/atomic/shared";
import { Link } from "react-router-dom";
import profilePicture from '../assets/manav.jpg'

const features = [
  {
    icon: Users,
    title: "Community Driven",
    text: "Made by people who build, for people who build. Every contribution makes us better.",
  },
  {
    icon: Code2,
    title: "Framework Agnostic",
    text: "Just HTML, CSS, and JavaScript. Take your favorite component anywhere.",
  },
  {
    icon: Globe,
    title: "Global Contributors",
    text: "Fresh perspectives and thoughtful details from creators around the world.",
  },
  {
    icon: RefreshCw,
    title: "Constant Updates",
    text: "A growing collection of ideas, with something new to discover every day.",
  },
];
export default function About() {
  return (
    <main className="container page about-page">
      <div className="about-intro">
        <PageHeading
          eyebrow="SMALL COMPONENTS. BIG IDEAS."
          title="About atomic"
          subtitle="We're on a mission to help designers and developers create beautiful, accessible, and consistent user interfaces."
        />
        <SocialButtons />
      </div>
      <div className="story-mission">
        <section>
          <span className="eyebrow">HOW IT ALL STARTED</span>
          <h2>
            Our Story<span className="section-dot">.</span>
          </h2>
          <p>
            Great interfaces are made of small, thoughtful details. We created atomic to make
            sharing and discovering those details simple and accessible to everyone.
          </p>
          <p>
            We believe the best ideas grow through collaboration and creativity. By bringing
            designers and developers together, we turn individual experiments into inspiration for
            the whole community.
          </p>
          <p>
            Whether you're shipping your first project or refining your craft, atomic is a space to
            learn, share, and grow. One small component can be the start of something extraordinary.
          </p>
        </section>
        <section className="mission-card">
          <span className="eyebrow">WHY WE BUILD</span>
          <h2>Our Mission</h2>
          <ul>
            {[
              "High-quality, accessible UI components for everyone.",
              "A collaborative community of designers and developers.",
              "Faster development with ready-to-use components.",
            ].map((text) => (
              <li key={text}>
                <Check size={18} />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="about-section">
        <h2>
          What Makes Us Different<span className="section-dot">.</span>
        </h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <span className="category-icon">
                <feature.icon size={22} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="about-section">
        <span className="eyebrow">THE HUMAN BEHIND THE PIXELS</span>
        <h2>
          Meet the Team<span className="section-dot">.</span>
        </h2>
        <Link to="https://www.linkedin.com/in/manav-shankar-397899256/" className="team-card">
          <img src={profilePicture} className="team-avatar" role="img" aria-label="Manav Shankar initials"/>
          <div>
            <h3>
              Manav Shankar <ArrowUpRight size={17} />
            </h3>
            <span>Developer</span>
            <p>
              An aspiring full-stack developer with a love for thoughtful interfaces, creative
              coding, and making the web a little more beautiful.
            </p>
          </div>
        </Link>
      </section>
      <section className="contact-cta">
        <div>
          <span className="eyebrow">LET’S MAKE SOMETHING GREAT</span>
          <h2>
            Get In Touch<span className="section-dot">.</span>
          </h2>
          <p>Have an idea, a question, or just want to say hello? We'd love to hear from you.</p>
        </div>
        <div className="social-buttons">
          <Button asChild>
            <a href="mailto:manavshankar20@gmail.com" target="_blank" rel="noreferrer">
              <Mail />
              Contact Us <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
