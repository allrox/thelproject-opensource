"use client";

import { useState } from "react";
import Image from "next/image";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
import { VideoSectionProps } from "./types";

export default function VideoSection({
  id,
  classes,
  title,
  subtitle,
  shortDescription,
  videoUrl,
  animate,
}: VideoSectionProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Extrair ID do vídeo do YouTube
  const extractVideoId = (url: string) => {
    const match = url.match(/(?:\/embed\/|v=)([a-zA-Z0-9_-]+)/);
    return match ? match[1] : "";
  };

  const videoId = extractVideoId(videoUrl);

  return (
    <Section id={id} classes={classes}>
      <div className="container">
        <SectionTitle as="h2">{title}</SectionTitle>
        <SectionTitle as="h3">{subtitle}</SectionTitle>

        <div className="flex justify-center mt-8">
          <div
            className="relative w-full max-w-3xl aspect-video rounded-lg overflow-hidden hover:scale-103 transition-transform duration-200 ease-in-out"
            data-aos={animate ? defaultAnimation : undefined}
          >
            {!videoLoaded ? (
              <button
                onClick={() => setVideoLoaded(true)}
                className="absolute inset-0 w-full h-full bg-black/70 flex items-center justify-center"
                aria-label="Reproduzir vídeo"
              >
                <Image
                  src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                  alt="Preview do vídeo"
                  fill
                  className="object-cover"
                />
                <span className="absolute text-white text-5xl">
                  <Image
                    src="/play.webp"
                    width={40}
                    height={40}
                    alt="Play button"
                    className="w-[50px] sm:w-[80px]"
                  />
                </span>
              </button>
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1`}
                title="YouTube video player"
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>

        <div className="my-8 text-sm text-[var(--text-neutral)]">
          {shortDescription}
        </div>
      </div>
    </Section>
  );
}
