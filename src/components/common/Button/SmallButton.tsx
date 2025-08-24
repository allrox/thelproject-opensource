import Button from "./Button";

type SmallButtonProps = React.ComponentProps<typeof Button> & {
  url: string;
  leadIcon?: React.ReactNode;
  trailIcon?: React.ReactNode;
  target?: string;
  rel?: string;
  pulse?: boolean;
};

export default function SmallButton({
  url,
  leadIcon,
  trailIcon,
  target,
  rel,
  pulse,
  ...props
}: SmallButtonProps) {
  return (
    <a
      className={`py-2 px-6 flex flex-row gap-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-base font-medium text-[var(--primary-content)] radius-sm w-fit h-fit items-center ${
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
