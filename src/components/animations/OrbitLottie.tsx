"use client";

import { Lottie } from "lottie-react";
import { useEffect, useState } from "react";

const orbitAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 160,
  h: 160,
  nm: "VIN orbit",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Orbit",
      sr: 1,
      ks: {
        o: { a: 0, k: 72 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 60, s: [360] },
          ],
        },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [86, 86] },
          nm: "Orbit ring",
          hd: false,
        },
        {
          ty: "st",
          c: { a: 0, k: [0.83, 0.68, 0.39, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1 },
          lc: 2,
          lj: 2,
          nm: "Gold stroke",
          hd: false,
        },
        {
          ty: "tr",
          p: { a: 0, k: [0, 0] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          r: { a: 0, k: 0 },
          o: { a: 0, k: 100 },
          sk: { a: 0, k: 0 },
          sa: { a: 0, k: 0 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
  ],
};

export default function OrbitLottie() {
  const [shouldPlay, setShouldPlay] = useState<boolean | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => setShouldPlay(!preference.matches);

    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => preference.removeEventListener("change", updatePlayback);
  }, []);

  if (shouldPlay === null) {
    return <div aria-hidden="true" className="orbit-lottie" />;
  }

  return (
    <Lottie
      src={orbitAnimation}
      autoplay={shouldPlay}
      loop={false}
      aria-hidden="true"
      className="orbit-lottie"
    />
  );
}
