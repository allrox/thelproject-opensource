// 'use client'

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HeroSectionProps } from "./types";
import Image from "next/image";
import Navbar from "../NavBar/Navbar";
import Section from "../common/Section/Section";
import SectionTitle from "../SectionTitle/SectionTitle";
import MediumButton from "../common/Button/MediumButton";

type Props = HeroSectionProps & {
  videoId?: string;
  startAt?: number;
  bgBlur: boolean;
};

export default function HeroSection({
  title,
  classes,
  subtitle,
  navbar,
  ctaLabel,
  imageLight = "/hero.webp",
  imageDark = "/hero.webp",
  videoId,
  bgBlur,
}: Props) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const selectedImage = theme === "dark" ? imageDark : imageLight;

  // const youtubeUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&start=${startAt}&controls=0&showinfo=0&rel=0&playsinline=1&loop=1&playlist=${videoId}`;

  return (
    <Section
      id="hero"
      classes={`relative min-h-svh py-20 px-6 text-center flex flex-col items-center justify-center overflow-hidden ${classes}`}
    >
      {bgBlur && <div className="absolute inset-0 z-[2] backdrop-blur-sm" />}

      {navbar ? <Navbar /> : undefined}

      {/* Fundo: vídeo ou imagem */}
      {videoId ? (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 min-w-full min-h-full aspect-video -translate-x-1/2 -translate-y-1/2 overflow-hidden z-0">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
              poster="/hero-dark.webp"
            >
              <source src="/arnold.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      ) : (
        <Image
          src={selectedImage}
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-cover object-top z-0"
        />
      )}

      {/* Aplicar escurecimento somente dentro da seção */}
      <div className="absolute inset-0 bg-[var(--foreground-hero-overlay)] z-[5]" />

      {/* Conteúdo sobre o fundo */}
      <div className="relative z-10 max-w-7xl mx-auto pb-20 px-0 sm:px-8">
        {title && (
          <SectionTitle as="h1" dataAOS="zoom-out-up">
            {title}
          </SectionTitle>
        )}
        {subtitle && (
          <SectionTitle
            as="h3"
            className="text-[var(--text-neutral)]"
            dataAOS="fade-up"
          >
            {subtitle}
          </SectionTitle>
        )}

        {ctaLabel && (
          <div className="animate-bounce">
            <MediumButton
              id="hero-cta"
              label={ctaLabel}
              url="#profile"
              data-aos="fade-zoom-in"
              classes="mx-auto "
            />
          </div>
        )}
      </div>
    </Section>
  );
}
