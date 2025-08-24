"use client";

import { GithubLogo, LinkedinLogo, CaretCircleUp } from "phosphor-react";
import ScrollButton from "../common/ScrollButton/ScrollButton";
import Image from "next/image";
import Signature from "../Signature/Signature";
import SustainabilityStamp from "../SustainabilityStamp/SustainabilityStamp";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-6 bg-[var(--bg-neutral-400)] text-[var(--text-neutral)]/80 text-sm py-12 px-6">
      <a
        id="whatsapp-contact"
        href="https://wa.me/5521969104763?text=Hey%20there!%20I%20Visited%20your%20website%20and%20wanna%20talk%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-4 z-50"
      >
        <Image
          src="/whatsapp.webp"
          alt="Logo"
          width={40}
          height={40}
          className="mx-auto mb-6"
        />
      </a>
      <div
        id="copyright"
        className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center md:justify-between gap-4"
      >
        <div className="flex items-center justify-center text-center gap-4">
          &copy; The LProject.{" "}
          {new Date().toLocaleDateString("pt-BR", {
            month: "2-digit",
            year: "numeric",
          })}
          . <Signature />
        </div>
        <SustainabilityStamp />
        <div className="flex flex-wrap gap-8 justify-center">
          <a
            href="https://github.com/allrox"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--primary)] transition"
          >
            <GithubLogo size={32} weight="fill" className="inline-block mr-1" />
            Github
          </a>

          <a
            href="https://www.linkedin.com/in/allrox/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--primary)] transition"
          >
            <LinkedinLogo
              size={32}
              weight="fill"
              className="inline-block mr-1"
            />
            LinkedIn
          </a>

          <ScrollButton
            label={
              <>
                <CaretCircleUp
                  size={32}
                  weight="fill"
                  className="inline-block mr-1"
                />
                Top
              </>
            }
            targetId="hero"
            className="hover:text-[var(--primary)] transition flex items-center gap-1"
          />
        </div>
      </div>
      {/* <div className="max-w-6xl mx-auto my-8 text-xs text-justify">
        Disclaimer: All information on our website is stored securely and used
        only to establish personalized communication, formulated according to
        your interests. All data provided will be used exclusively by our
        company and will never be disclosed to third parties. We will never send
        spam. This site is NOT owned by Facebook and is NOT part of Facebook or
        Meta Inc. Furthermore, this site is in no way endorsed by Facebook.
        Results may vary from person to person. All testimonials, although real
        and kindly submitted by customers, DO NOT represent unique results, as
        each individual is different.
      </div> */}
    </footer>
  );
}
