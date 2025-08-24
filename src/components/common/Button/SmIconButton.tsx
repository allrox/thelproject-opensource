import Button from "./Button";

type IconButtonProps = React.ComponentProps<typeof Button> & {
  url: string;
  icon: React.ReactNode;
  target?: string;
  rel?: string;
  pulse?: boolean;
};

export default function SmIconButton({
  url,
  icon,
  target,
  rel,
  pulse,
  ...props
}: IconButtonProps) {
  return (
    <a
      className={`w-10 h-10 flex flex-row mx-auto bg-[var(--primary)] hover:bg-[var(--primary-hover)] font-bold text-[var(--primary-content)] radius-full items-center justify-center ${
        pulse ? "glow-pulse" : ""
      }`}
      href={url}
      target={target}
      rel={rel}
    >
      {icon}
      <Button {...props} />
    </a>
  );
}
