import { openOverlay } from "./overlay";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export function Design({ t }: { t: (en: string, th: string) => string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(false);
  const labels = [
    t("Oil drum verification at a glance", "สรุปขั้นตอนการตรวจสอบประเภทถังน้ำมัน"),
    t("Oil drum verification · Phase 1", "การตรวจสอบประเภทถังน้ำมัน · ระยะที่ 1"),
    t("Position the cart", "จอดรถขนย้าย"),
    t("Check the signal light", "ตรวจไฟสถานะ"),
    t("Scan the drum barcode", "สแกนบาร์โค้ดบนฝาถัง"),
    t("Scan the lane QR code", "สแกน QR Code ประจำราง"),
    t("Confirm the OK signal", "ตรวจสอบผลการสแกน OK"),
    t("Wait for the stopper", "รอให้ตัวกั้นเลื่อนลง"),
    t("Move the drum onto the rollers", "ดันถังเข้ารางลูกกลิ้ง"),
    t("Respond to an NG result", "การปฏิบัติเมื่อเกิด NG"),
    t("Safety reminders", "ข้อควรระวัง"),
  ];
  const src = (n: number) =>
    "./assets/guides/" +
    (n ? String(n).padStart(2, "0") : "overview") +
    ".webp";
  function move(n: number) {
    setZoom(false);
    frame.current?.scrollTo(0, 0);
    setPage(n);
  }
  return (
    <>
      <h4>Oil Drum Type Inspection System · Phase&nbsp;1</h4>
      <p>
        {t(
          "I designed these Thai guides for a Kaizen project. The slides walk operators through each scan. The infographic puts the OK and NG paths side by side for quick reference.",
          "ผมออกแบบสื่อภาษาไทยสำหรับโครงการ Kaizen ชุดนี้ สไลด์อธิบายทีละขั้นตอน ส่วนอินโฟกราฟิกสรุปวิธีปฏิบัติเมื่อผลสแกนเป็น OK หรือ NG ให้ดูได้ในหน้าเดียว",
        )}
      </p>
      <div className="guides">
        {[1, 0].map((n) => (
          <button
            key={n}
            aria-haspopup="dialog"
            onClick={(e) =>
              openOverlay(viewer.current, e.currentTarget, () => move(n))
            }
          >
            <img loading="lazy" src={src(n)} alt={labels[n]} />
            <strong>
              {n
                ? t("Presentation · 10 slides", "สไลด์นำเสนอ · 10 หน้า")
                : t("Infographic", "อินโฟกราฟิก")}{" "}
              <ArrowUpRight />
            </strong>
          </button>
        ))}
      </div>
      <div className="role">
        <small>
          {t("Team project · IT internship", "โปรเจกต์ทีม · ฝึกงานไอที")}
        </small>
        <h4>Hydraulic Tank RFID Verification System</h4>
        <p>
          {t(
            "I worked from the team’s existing code in a separate branch. I extended the RFID reader configuration tool, Android handheld app and web dashboard, including user access controls. The team could review and adopt individual changes.",
            "ผมแยกสาขาจากโค้ดเดิมของทีมเพื่อพัฒนาต่อทั้งโปรแกรมตั้งค่าเครื่องอ่าน RFID แอปบนเครื่อง Android Handheld และเว็บแดชบอร์ด รวมถึงการจัดการผู้ใช้และสิทธิ์ เพื่อให้ทีมเลือกนำส่วนที่เหมาะสมไปใช้",
          )}
        </p>
      </div>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label={t("Design gallery", "แกลเลอรีผลงาน")}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onKeyDown={(e) => {
          if (zoom || !page) return;
          if (e.key === "ArrowRight" && page < 10) move(page + 1);
          if (e.key === "ArrowLeft" && page > 1) move(page - 1);
        }}
      >
        <div className="bar">
          <strong aria-live="polite">{labels[page]}</strong>
          <button
            aria-label={t("Zoom", "ขยายภาพ")}
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            aria-label={t("Close", "ปิด")}
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
        </div>
        <div ref={frame} className="frame" tabIndex={0}>
          <img
            key={page}
            className={zoom ? "large" : ""}
            src={src(page)}
            alt={labels[page]}
            onClick={() => setZoom(!zoom)}
          />
        </div>
        {page > 0 && (
          <div className="bar controls">
            <button disabled={page === 1} onClick={() => move(page - 1)}>
              <ChevronLeft />
              {t("Previous", "ก่อนหน้า")}
            </button>
            <span>{page} / 10</span>
            <button disabled={page === 10} onClick={() => move(page + 1)}>
              {t("Next", "ถัดไป")}
              <ChevronRight />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
