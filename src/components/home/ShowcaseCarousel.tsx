"use client";

import { useState } from "react";
import Link from "next/link";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

export type ShowcaseCard = {
  category: string;
  title: string;
  href: string;
  description: string;
  image: string;
  imagePosition?: string;
};

type ShowcaseCarouselProps = {
  cards: ShowcaseCard[];
  label: string;
};

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={direction === "left" ? "rotate-180" : undefined}
    >
      <path
        d="M2.5 8h10m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ShowcaseCarousel({
  cards,
  label,
}: ShowcaseCarouselProps) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

  return (
    <div className="carousel-wrap">
      <Swiper
        className="showcase-swiper"
        aria-label={label}
        onSwiper={setSwiper}
        slidesPerView={1.12}
        spaceBetween={14}
        breakpoints={{
          560: { slidesPerView: 1.65, spaceBetween: 16 },
          760: { slidesPerView: 2.2, spaceBetween: 18 },
          1040: { slidesPerView: 3.05, spaceBetween: 20 },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.title}>
            <Link className="showcase-card" href={card.href}>
              <div
                className="showcase-image"
                aria-hidden="true"
                style={{
                  backgroundImage: `url("${card.image}")`,
                  backgroundPosition: card.imagePosition ?? "center",
                }}
              />
              <div className="showcase-shade" aria-hidden="true" />
              <div className="showcase-content">
                <span className="showcase-tag">{card.category}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="carousel-controls">
        <button
          type="button"
          aria-label={`Previous ${label.toLowerCase()} slide`}
          onClick={() => swiper?.slidePrev()}
        >
          <ArrowIcon direction="left" />
        </button>
        <button
          type="button"
          aria-label={`Next ${label.toLowerCase()} slide`}
          onClick={() => swiper?.slideNext()}
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
