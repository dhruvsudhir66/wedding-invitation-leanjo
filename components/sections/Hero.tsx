
import { Reveal } from "../ui/Reveal";

export function Hero({
  name,
  date,
  image,
}: {
  name: string;
  date: string;
  image: string;
}) {
  return (
    <section id="home" className="hero">
      {/* Background photograph */}
      <div
        className="hero-background"
        style={{ backgroundImage: `url("${image}")` }}
        aria-hidden="true"
      />

      {/* Soft editorial overlay */}
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-grain" aria-hidden="true" />

      {/* Hero content */}
      <Reveal className="hero-content">
        <div className="hero-heading">
          <span className="eyebrow hero-eyebrow">
            A CELEBRATION OF LOVE
          </span>

          <p className="script hero-intro">
            with joyful hearts,
          </p>

          <h1>{name}</h1>

          <div
            className="hero-divider"
            aria-hidden="true"
          >
            <i />
            <span>✳</span>
            <i />
          </div>

          <p className="hero-date">{date}</p>

          <p className="hero-caption">
            Together, in a moment that becomes forever.
          </p>
        </div>

        <a
          className="scroll-cue"
          href="#couple"
          aria-label="Discover our story"
        >
          <span>DISCOVER OUR STORY</span>
          <span className="scroll-cue-arrow">↓</span>
        </a>
      </Reveal>

      {/* Editorial side detail */}
      <div className="hero-side-note" aria-hidden="true">
        TWO HEARTS · ONE BEAUTIFUL STORY
      </div>
    </section>
  );
}
