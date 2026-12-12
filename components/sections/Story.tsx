
import { Reveal } from "../ui/Reveal";

type StoryItem = {
  year: string;
  title: string;
  text: string;
};

export function Story({
  items,
  image,
}: {
  items: readonly StoryItem[];
  image: string;
}) {
  return (
    <section id="story" className="story-section">

      <Reveal className="story-header">
        <span className="story-eyebrow">
          A LITTLE BIT OF US
        </span>

        <h2>
          It started with
          <br />
          <em>a story.</em>
        </h2>

        <p>
          Every love story has a beginning.
          Here's a little glimpse of ours.
        </p>
      </Reveal>

      <Reveal className="story-feature">
        <div className="story-image">
          <img
            src={image}
            alt="A beautiful moment shared by the couple"
            loading="lazy"
            decoding="async"
          />
        </div>

        <span className="story-image-caption">
          YOU, ME & EVERYTHING IN BETWEEN
        </span>
      </Reveal>

      {/* A simple personal note */}
      <Reveal className="story-note">
        <p>
          Somewhere between all the little moments,
          we found something beautiful in each other.
          And now, we're ready for forever.
        </p>
      </Reveal>

    </section>
  );
}
