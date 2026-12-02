import { AdContainer } from "@/components/AdContainer";

export function DesktopAdSidebar() {
  return (
    <aside
      aria-label="Sidebar advertisement"
      className="hidden w-[300px] min-w-0 self-start xl:sticky xl:top-28 xl:block"
    >
      <AdContainer variant="sidebar" />
    </aside>
  );
}