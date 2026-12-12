
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface SaveTheDateCoverProps {
  names: string;
  date: string;
  image: string;
  onOpen: () => void;
}

export function SaveTheDateCover({
  names,
  date,
  image,
  onOpen,
}: SaveTheDateCoverProps) {
  const reduce = useReducedMotion();

  const nameParts = names.split(/\s*[·|]\s*/);
  const hasAmpersand = nameParts.length === 2;

  const easing = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.section
      className="cover-screen"
      exit={
        reduce
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 1.025,
              filter: "blur(6px)",
            }
      }
      transition={{
        duration: reduce ? 0.15 : 1,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      {/* Background photograph */}
      <div
        className="cover-background"
        style={{
          backgroundImage: `url("${image}")`,
        }}
        aria-hidden="true"
      />

      {/* Contrast overlay */}
      <div
        className="cover-overlay"
        aria-hidden="true"
      />

      {/* Background texture */}
      <div
        className="cover-grain"
        aria-hidden="true"
      />

      {/* Main content */}
      <motion.div
        className="cover-frame"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduce ? 0 : 1.1,
          ease: easing,
        }}
      >
        <header className="cover-top">
          <span className="cover-kicker">
            TOGETHER WITH THEIR FAMILIES
          </span>

          <span className="cover-overline">
            INVITE YOU TO CELEBRATE
          </span>
        </header>
        <div className="cover-centerpiece">
          <div className="cover-heading-group">
            <br/>
            <span className="cover-eyebrow">
              THE BETROTHAL OF
            </span>

            <h1 className="cover-title">
              {hasAmpersand ? (
                <>
                  <span>{nameParts[0].trim()}</span>

                  <span className="cover-name-separator">
                    ·
                  </span>

                  <span>{nameParts[1].trim()}</span>
                </>
              ) : (
                names
              )}
            </h1>
          </div>

          <div
            className="cover-ornament"
            aria-hidden="true"
          >
            <i />
            <span>✳</span>
            <i />
          </div>

          <div className="cover-details">
            <p className="cover-date">{date}</p>

            <p className="cover-invite">
              A day to remember. A story to celebrate.
            </p>
          </div>

          <button
            type="button"
            className="open-invitation"
            onClick={onOpen}
            aria-label="Open wedding invitation"
          >
            <span>OPEN INVITATION</span>

            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </div>

        <footer className="cover-bottom">
          <span className="cover-bottom-line" />

          <span className="cover-bottom-note">
            A CELEBRATION OF LOVE
          </span>

          <span className="cover-bottom-line" />
        </footer>
      </motion.div>
    </motion.section>
  );
}
