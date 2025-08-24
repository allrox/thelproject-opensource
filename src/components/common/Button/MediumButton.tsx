import Button from "./Button";

type MediumButtonProps = React.ComponentProps<typeof Button> & {
  url?: string;
  type?: string;
  name?: string;
  classes?: string;
  leadIcon?: React.ReactNode;
  trailIcon?: React.ReactNode;
  target?: string;
  rel?: string;
  pulse?: boolean; // Added pulse prop for glowing effect
};

export default function MediumButton({
  url,
  type,
  name,
  leadIcon,
  trailIcon,
  classes,
  target,
  rel,
  pulse,
  ...props
}: MediumButtonProps) {
  return (
    <a
      className={`py-4 px-10 flex flex-row gap-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-xl font-medium text-[var(--primary-content)] radius-md w-fit items-center ${pulse ? "glow-pulse" : ""} ${classes}`}
      href={url}
      target={target}
      rel={rel}
      type={type}
    >
      {leadIcon}
      <Button {...props} name={name} />
      {trailIcon}
    </a>
  );
}
