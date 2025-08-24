"use client";

import { ScrollButtonProps } from "./types";

export default function ScrollButton({
  label,
  targetId,
  className,
}: ScrollButtonProps) {
  function handleClick() {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <button onClick={handleClick} className={className}>
      {label}
    </button>
  );
}
