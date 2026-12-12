
import { Reveal } from "../ui/Reveal";

interface FooterProps {
  names: string;
  date: string;
}

export function Footer({ names, date }: FooterProps) {
  return (
    <footer className="wedding-footer">

      <Reveal className="footer-content">

        <span className="footer-eyebrow">
          OUR FOREVER BEGINS
        </span>

        <div className="footer-ornament" aria-hidden="true">
          <span />
          <i>✳</i>
          <span />
        </div>

        <p className="footer-script">
          With love,
        </p>

        <h2 className="footer-names">
          {names}
        </h2>

        <p className="footer-date">
          {date}
        </p>

        <div className="footer-bottom-message">
          <span />
          <p>
            WE LOOK FORWARD TO CELEBRATING WITH YOU
          </p>
          <span />
        </div>

      </Reveal>

      <div className="footer-copyright">
        <span>Wyvernstack</span>
        <span>© {new Date().getFullYear()}</span>
      </div>

    </footer>
  );
}
