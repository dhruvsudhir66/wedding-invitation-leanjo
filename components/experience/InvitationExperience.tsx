
"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { wedding as w } from "@/config/wedding";
import { SaveTheDateCover } from "./SaveTheDateCover";
import { ParallaxBackdrop } from "./ParallaxBackdrop";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Couple } from "@/components/sections/Couple";
import { Story } from "@/components/sections/Story";
import { Gallery } from "@/components/sections/Gallery";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { Events } from "@/components/sections/Events";
import { Footer } from "@/components/sections/Footer";
import { Music2, VolumeX } from "lucide-react";

export function InvitationExperience() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const reduce = useReducedMotion();

  const playMusic = async () => {
    const audio = audioRef.current;

    if (!audio || !w.music.src) return;

    try {
      await audio.play();
      setMusicPlaying(true);
    } catch (error) {
      console.error("Wedding music playback failed:", error);
      setMusicPlaying(false);
    }
  };

  const pauseMusic = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();
    setMusicPlaying(false);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      await playMusic();
    } else {
      pauseMusic();
    }
  };

  const openInvitation = () => {
    setOpened(true);

    // Attempt playback directly from the user's button interaction.
    void playMusic();

    window.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <main className="invitation-shell">

      {w.music.src && (
        <audio
          ref={audioRef}
          src={w.music.src}
          loop
          preload="auto"
          onPlay={() => setMusicPlaying(true)}
          onPause={() => setMusicPlaying(false)}
          onError={() => {
            setMusicPlaying(false);
            console.error("Unable to load wedding music:", w.music.src);
          }}
        />
      )}

      <AnimatePresence mode="wait">
        {!opened ? (
          <SaveTheDateCover
            key="cover"
            names={`${w.couple.partnerOne} · ${w.couple.partnerTwo}`}
            date={w.date.display}
            image={w.images.cover}
            onOpen={openInvitation}
          />
        ) : (
          <motion.div
            key="main"
            className="main-invitation"
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, y: 30 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0.15 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ParallaxBackdrop image={w.images.hero} />
            <div className="invitation-content">
            {/* <Navigation monogram={w.couple.monogram} /> */}

            <Hero
              name={`${w.couple.partnerOne} · ${w.couple.partnerTwo}`}
              date={w.date.display}
              image={w.images.hero}
            />

            <div className="intro-strip">
              <span>{w.couple.tagline}</span>
              <i>✳</i>
              <span>
                {w.date.day} · {w.date.year}
              </span>
            </div>

            <Couple
              groom={w.couple.groom}
              bride={w.couple.bride}
            />

            <Story
              items={w.story}
              image={w.images.story}
            />

            <Gallery
              images={[
                "/images/couple-1.jpeg",
                "/images/couple-2.jpeg",
                "/images/couple-3.jpeg",
                "/images/hero.jpeg",
                "/images/couple-5.jpeg",
              ]}
            />

            <CountdownSection
              date={w.date.iso}
              image={w.images.countdown}
            />

            <Events events={w.events} />

            <Footer
              names={`${w.couple.partnerOne} · ${w.couple.partnerTwo}`}
              date={w.date.display}
            />
            </div>

            {w.music.src && (
              <button
                className="music-toggle"
                type="button"
                onClick={toggleMusic}
                aria-label={
                  musicPlaying
                    ? "Pause wedding music"
                    : "Play wedding music"
                }
                aria-pressed={musicPlaying}
              >
                {musicPlaying ? (
                  <Music2 size={16} />
                ) : (
                  <VolumeX size={16} />
                )}

                <span>
                  {musicPlaying ? "MUSIC ON" : "MUSIC OFF"}
                </span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
