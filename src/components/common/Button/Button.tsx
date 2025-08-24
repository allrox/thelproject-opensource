import { DefaultButton } from "./types";

export default function Button({ id, name, label, pulse }: DefaultButton) {
  return (
    <button id={id} name={name} className={pulse ? "glow-pulse" : ""}>
      {label}
    </button>
  );
}
