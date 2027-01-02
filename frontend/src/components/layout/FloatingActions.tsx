import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-20 z-30 flex flex-col items-end gap-2 lg:bottom-5">
      <ScrollToTopButton />
      <WhatsAppButton />
    </div>
  );
}
