"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function ParallaxBackdrop({ image }: { image: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 2600], [0, reduce ? 0 : -420]);
  const scale = useTransform(scrollY, [0, 2600], [1.04, reduce ? 1.04 : 1.18]);

  const imageSrc =
  /^https?:\/\//i.test(image) || image.startsWith("/")
    ? image
    : `/${image.replace(/^\.\//, "")}`;

  return (
    <div className="parallax-backdrop" aria-hidden="true">
      <motion.div className="parallax-backdrop-image" style={{ y, scale }}>
        <Image src={imageSrc} alt="" fill priority sizes="100vw" quality={90} />
      </motion.div>
      <div className="parallax-backdrop-shade" />
      <div className="parallax-backdrop-vignette" />
      <div className="parallax-backdrop-grain" />
    </div>
  );
}
