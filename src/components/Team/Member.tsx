import { TeamMember } from "./types";
import Image from "next/image";
import SectionTitle from "../SectionTitle/SectionTitle";
import {
  LinkedinLogo,
  InstagramLogo,
  WhatsappLogo,
  GithubLogo,
} from "phosphor-react";

export default function Member({
  name,
  role,
  image,
  description,
  linkedin,
  instagram,
  whatsapp,
  github,
}: TeamMember) {
  return (
    <div
      className="flex flex-col border-1 border-[var(--primary)]/15 hover:border-[var(--primary)]/50 transition p-4 gap-8 radius-md min-w-[290px] max-w-[450px]"
      data-aos="flip-up"
    >
      <Image
        src={image}
        alt="Team Image"
        width={350}
        height={350}
        className="min-w-full"
      />
      <div className="!text-start">
        <SectionTitle as="h4" className="!mb-2">
          {name}
        </SectionTitle>
        <SectionTitle as="h5" className="!mb-2">
          {role}
        </SectionTitle>
        <div>
          <p className="mb-6 !text-sm !font-light line-clamp-5">
            {description}
          </p>
        </div>
        <div>
          <div className="flex flex-row gap-2 text-[var(--primary)]">
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinLogo
                  size={40}
                  weight="fill"
                  className="hover:scale-108 transition"
                />
              </a>
            )}
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                <InstagramLogo
                  size={40}
                  weight="fill"
                  className="hover:scale-108 transition"
                />
              </a>
            )}
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsappLogo
                  size={40}
                  weight="fill"
                  className="hover:scale-108 transition"
                />
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer">
                <GithubLogo
                  size={40}
                  weight="fill"
                  className="hover:scale-108 transition"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
