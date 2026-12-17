import { useLayoutEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut, ArrowUpRight } from "lucide-react";

const screens = [
  ["picked", "Measurement trend", "แนวโน้มผลตรวจ"],
  ["summary", "OK / NG summary", "สรุป OK / NG"],
  ["defects", "Defect monitoring", "ติดตาม Defect"],
  ["distribution", "Distribution", "การกระจายตัว"],
] as const;

export function Inspection({
  th,
  preview = false,
  demo,
}: {
  th: boolean;
  preview?: boolean;
  demo?: string;
}) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const panel = frame.current;
    if (panel)
      panel.scrollTo(
        zoom ? (panel.scrollWidth - panel.clientWidth) * 0.55 : 0,
        zoom ? (panel.scrollHeight - panel.clientHeight) / 2 : 0,
      );
  }, [zoom, index]);
  const label = th ? 2 : 1;
  const current = screens[index];
  const photo = (
    <img
      width={1920}
      height={1128}
      src={"./assets/cnc/" + current[0] + ".webp"}
      alt={
        (th ? "ภาพหน้าจอเว็บเดโม CNC · " : "CNC demo screenshot · ") +
        current[label]
      }
    />
  );
  if (preview) return <div className="cncCover">{photo}</div>;
  return (
    <div className="cncGallery">
      <div className="cncTools">
        <small>
          {th ? "ภาพจากเว็บเดโม · ข้อมูลจำลอง" : "Demo screenshots · Sample data"}
        </small>
        <a target="_blank" rel="noopener noreferrer" href={demo}>
          {th ? "เปิดเว็บเดโม" : "Open live demo"} <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="cncViews">
        {screens.map((s, i) => (
          <button
            key={s[0]}
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setZoom(false);
              frame.current?.scrollTo(0, 0);
            }}
          >
            {s[label]}
          </button>
        ))}
      </div>
      <div
        className="cncFrame"
        ref={frame}
        tabIndex={zoom ? 0 : undefined}
        aria-label={current[label]}
      >
        <button
          className={zoom ? "magnified" : ""}
          onClick={() => {
            frame.current?.scrollTo(0, 0);
            setZoom(!zoom);
          }}
          aria-label={
            zoom ? (th ? "ย่อภาพ" : "Zoom out") : th ? "ขยายภาพ" : "Zoom in"
          }
        >
          {photo}
          <i>{zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}</i>
        </button>
      </div>
    </div>
  );
}
