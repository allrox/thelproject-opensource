import type { Badge } from "./types";

export default function Badge({ id, content, leadIcon, trailIcon }: Badge) {
  return (
    <div
      id={id}
      className="flex flex-row justify-center items-center gap-1 text-sm font-medium bg-[var(--primary)] text-[var(--primary-content)] py-1 px-3 radius-full"
    >
      {leadIcon ? leadIcon : null}
      {content}
      {trailIcon ? trailIcon : null}
    </div>
  );
}
