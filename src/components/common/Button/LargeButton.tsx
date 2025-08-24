import React from "react";
import Button from "./Button";

type LargeButtonProps = React.ComponentProps<typeof Button> & {
  url: string;
  leadIcon?: React.ReactNode;
  trailIcon?: React.ReactNode;
  target?: string;
  rel?: string;
  pulse?: boolean; // Added pulse prop for glowing effect
};

export default function LargeButton({
  url,
  leadIcon,
  trailIcon,
  target,
  rel,
  pulse,
  ...props
}: LargeButtonProps) {
  return (
    <a
      className={`py-6 px-14 flex flex-row gap-4 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-2xl font-medium text-[var(--primary-content)] radius-md w-fit h-fit items-center ${
        pulse ? "glow-pulse" : ""
      }`}
      href={url}
      target={target}
      rel={rel}
    >
      {leadIcon}
      <Button {...props} />
      {trailIcon}
    </a>
  );
}
