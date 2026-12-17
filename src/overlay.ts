import { flushSync } from "react-dom";
export function openOverlay(
  dialog: HTMLDialogElement | null,
  trigger: HTMLElement,
  update: () => void,
) {
  if (!dialog || dialog.open) return;
  const top = window.scrollY;
  const restore = () => window.scrollTo({ top, behavior: "instant" });
  document.documentElement.classList.add("locked");
  flushSync(update);
  dialog.showModal();
  dialog.scrollTop = 0;
  restore();
  dialog.addEventListener(
    "close",
    () => {
      document.documentElement.classList.remove("locked");
      trigger.focus({ preventScroll: true });
      restore();
    },
    { once: true },
  );
}
