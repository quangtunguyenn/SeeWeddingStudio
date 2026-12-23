import { site } from "@/data/site";
import { PhoneIcon, ZaloIcon } from "@/components/icons";

/** Nút liên hệ nhanh góc dưới bên phải: Zalo (icon gốc đổi tông đen trắng, không bo/viền) + Gọi điện. */
export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-center gap-3 md:bottom-8 md:right-7">
      <a
        href={site.zalo}
        target="_blank"
        rel="noreferrer"
        aria-label={`Nhắn Zalo ${site.phoneDisplay}`}
        className="group relative block h-12 w-12 transition-transform duration-300 hover:-translate-y-1 md:h-14 md:w-14"
      >
        <ZaloIcon className="h-full w-full drop-shadow-[0_8px_18px_rgba(18,17,16,0.35)]" />
        <Tooltip>Nhắn Zalo</Tooltip>
      </a>
      <a
        href={`tel:${site.phone}`}
        aria-label={`Gọi ${site.phoneDisplay}`}
        className="group relative grid h-12 w-12 place-items-center rounded-full bg-ink text-paper shadow-[0_8px_20px_rgba(0,0,0,0.3)] ring-1 ring-paper/40 transition-transform duration-300 hover:-translate-y-1 md:h-14 md:w-14"
      >
        <span className="absolute inset-0 rounded-full bg-ink [animation:pulse-ring_1.8s_ease-out_infinite]" />
        <span className="absolute inset-0 rounded-full bg-ink [animation:pulse-ring_1.8s_ease-out_0.6s_infinite]" />
        <PhoneIcon className="relative h-5 w-5 [animation:ring_1.6s_ease-in-out_infinite] md:h-6 md:w-6" />
        <Tooltip>{site.phoneDisplay}</Tooltip>
      </a>
    </div>
  );
}

function Tooltip({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap bg-ink px-3 py-1.5 text-xs font-medium text-paper opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
      {children}
    </span>
  );
}
