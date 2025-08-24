import type { Badge } from "./types";

export default function LargeBadge({
  id,
  content,
  leadIcon,
  trailIcon,
}: Badge) {
  return (
    <div
      id={id}
      className="flex flex-row justify-center items-center gap-1 text-lg font-medium bg-[var(--primary)] text-[var(--primary-content)] py-3 px-8 radius-full"
    >
      {leadIcon ? leadIcon : null}
      {content}
      {trailIcon ? trailIcon : null}
    </div>
  );
}
