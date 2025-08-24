import { Barbell } from "phosphor-react";
import { TopBar } from "./types";

export default function TopBarSection({ title, showIcon }: TopBar) {
  return (
    <div id="topbar" className="relative py-4 px-6 bg-[var(--primary)]">
      <div className="gap-2 flex justify-center items-center max-w-6xl mx-auto font-medium text-[var(--primary-content)]">
        {showIcon ? <Barbell size={24} weight="regular" /> : null}
        <aside role="note" className="text-sm md:text-xl">
          {title}{" "}
        </aside>
      </div>
    </div>
  );
}
