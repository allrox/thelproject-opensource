"use client";

import { FeedbackRollingSectionProps } from "./types";
import FeedbackCard from "./FeedbackCard";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";

export default function FeedbackRollingSection({
  id,
  classes,
  title,
  subtitle,
  feedbacks,
}: FeedbackRollingSectionProps) {
  return (
    <Section id={id} classes={classes}>
      <a
        href="https://share.google/lLJmF2CgzVFENd496"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          src="/google-ratings.webp"
          width={150}
          height={150}
          alt="Google Review"
          className="mx-auto pb-6"
        />
      </a>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>

        {/* swiper em vez de grid */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
          }}
          className="py-8" // padding opcional
        >
          {feedbacks.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="mb-8">
                <FeedbackCard testimonial={item} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Section>
  );
}
