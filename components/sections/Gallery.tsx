
import Image from "next/image";
import { Reveal } from "../ui/Reveal";

const descriptions = [
  "A reflection of the couple in a framed photograph",
  "A quiet, affectionate embrace",
  "A close-up of their hands resting together",
  "A moment together in front of a heritage building",
  "A candid moment during their walk",
];

export function Gallery({ images }: { images: readonly string[] }) {
  return (
    <section id="gallery" className="wedding-gallery">
      <Reveal className="gallery-heading">
        <span className="gallery-eyebrow">MOMENTS WE KEEP</span>
        <h2>A little bit of <em>forever.</em></h2>
        <p>The quiet moments, the little gestures, and everything in between.</p>
      </Reveal>

      <div className="gallery-grid">
        {images.slice(0, 5).map((src, index) => (
          <Reveal
            key={`${src}-${index}`}
            className={`gallery-item gallery-item-${index + 1}`}
          >
            <div className="gallery-image-wrap">
              <Image
                src={src}
                alt={descriptions[index] ?? "A moment from the couple's story"}
                fill
                sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 30vw"
                priority={index === 0 || index === 1}
                quality={88}
                className="gallery-photo"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <p className="gallery-footnote">
        THE LITTLE MOMENTS THAT MEAN EVERYTHING
      </p>
    </section>
  );
}
