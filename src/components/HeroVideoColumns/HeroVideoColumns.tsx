"use client";

import Image from "next/image";
import { useState } from "react";
import { Rocket } from "phosphor-react";
import Section from "../common/Section/Section";
import Navbar from "../NavBar/Navbar";
import { defaultAnimation } from "../AosAnimate/AnimationConfig";
import { VideoSectionProps } from "./types";
import SectionTitle from "../SectionTitle/SectionTitle";
import MediumButton from "../common/Button/MediumButton";

export default function HeroVideo({
  id,
  classes,
  navbar,
  animate,
  title,
  subtitle,
  shortDescription,
  videoUrl,
  buttonLabel,
  buttonURL,
  pulse,
}: VideoSectionProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Extrair ID do vídeo do YouTube
  const extractVideoId = (url: string) => {
    const match = url.match(/(?:\/embed\/|v=)([a-zA-Z0-9_-]+)/);
    return match ? match[1] : "";
  };

  const videoId = extractVideoId(videoUrl);

  return (
    <Section id={id} classes={`relative bg-[var(--bg-neutral-400)] ${classes}`}>
      <div className="container flex flex-col justify-center py-4">
        {navbar && <Navbar />}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 py-10 lg:py-28 gap-16"
          data-aos="fade-left"
        >
          <div className="flex flex-col order-2 justify-center">
            <SectionTitle
              as="h1"
              className="!text-5xl text-center lg:text-start"
            >
              {title}
            </SectionTitle>
            <SectionTitle as="h3" className=" text-center lg:text-start">
              {subtitle}
            </SectionTitle>
            <div className="flex flex-col gap-6 text-sm items-center lg:items-start text-[var(--text-neutral)]">
              {buttonURL && buttonLabel && (
                <MediumButton
                  label={buttonLabel}
                  url={buttonURL}
                  pulse={pulse}
                  trailIcon={<Rocket size={28} weight="regular" />}
                />
              )}
            </div>
          </div>

          <div className="order-1">
            <div className="flex justify-center flex-col items-center">
              <div
                className="relative w-full max-w-xl xl:max-w-4xl aspect-video rounded-lg overflow-hidden hover:scale-103 transition-transform duration-200 ease-in-out"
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
              {shortDescription && <p>{shortDescription}</p>}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
