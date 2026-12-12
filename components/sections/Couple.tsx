
"use client";

import { Reveal } from "../ui/Reveal";

type Person = {
  role: string;
  name: string;
  description: string;
  image: string;
};

export function Couple({
  groom,
  bride,
}: {
  groom: Person;
  bride: Person;
}) {
  return (
    <section id="couple" className="couple-editorial">

      {/* Section heading */}
      <Reveal className="couple-editorial-header">
        <span className="couple-overline">
          A LITTLE INTRODUCTION
        </span>

        <h2>
          The two behind
          <br />
          <em>the story.</em>
        </h2>

        <p>
          Before forever begins, there are two stories
          worth knowing.
        </p>
      </Reveal>

      {/* Portrait composition */}
      <div className="couple-editorial-grid">
                {/* Bride */}
        <Reveal className="editorial-person bride-editorial" delay={0.15}>
          <article>
            <div className="editorial-photo">
              <img
                src={bride.image}
                alt={bride.name}
                loading="lazy"
                decoding="async"
              />

              <div className="editorial-photo-shade" />

              <div className="editorial-photo-caption">
                <span>{bride.role}</span>
                <h3>{bride.name}</h3>
              </div>
            </div>

            <div className="editorial-description">
              <span className="editorial-description-mark">
                01
              </span>

              <p>{bride.description}</p>
            </div>
          </article>
        </Reveal>

        {/* Groom */}
        <Reveal className="editorial-person groom-editorial">
          <article>
            <div className="editorial-photo">
              <img
                src={groom.image}
                alt={groom.name}
                loading="lazy"
                decoding="async"
              />

              <div className="editorial-photo-shade" />

              <div className="editorial-photo-caption">
                <span>{groom.role}</span>
                <h3>{groom.name}</h3>
              </div>
            </div>

            <div className="editorial-description">
              <span className="editorial-description-mark">
                02
              </span>

              <p>{groom.description}</p>
            </div>
          </article>
        </Reveal>

      </div>

      {/* Closing line */}
      <Reveal className="couple-editorial-footer">
        <span className="editorial-footer-rule" />
        <p>And this is where our forever begins.</p>
      </Reveal>

    </section>
  );
}
