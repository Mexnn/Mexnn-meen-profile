import { Design } from "./Design";
import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  FolderTree,
  BookOpen,
  Gamepad2,
  Leaf,
  PanelsTopLeft,
} from "lucide-react";
import {
  siTypescript,
  siJavascript,
  siReact,
  siTailwindcss,
  siGit,
  siGithub,
} from "simple-icons";
import "./style.css";

const git = "https://github.com/Mexnn",
  fb = "https://www.facebook.com/share/";
const Brand = () => (
  <a href="#home" className="brand flex items-center gap-3">
    <svg width="47" viewBox="0 0 54 30" fill="currentColor" aria-hidden>
      <path d="M0 29 12 1h9l-9 28zm22-28 8 10-7 6-5-6zm2 17L47 1h7L29 24zm17-2L53 5v24H41z" />
    </svg>
    MEXNN
  </a>
);
function App() {
  const [th, setTh] = useState(false),
    [light, setLight] = useState(false),
    [open, setOpen] = useState(false),
    [active, select] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const t = (en: string, thai: string) => (th ? thai : en);
  useEffect(() => {
    document.documentElement.lang = th ? "th" : "en";
  }, [th]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const projects = [
    {
      title: "CNC Inspection Trend Dashboard",
      body: t(
        "I built this full-stack application independently during my internship and presented it at the factory’s Kaizen event. Inspectors can filter check sheets, compare measurements with MIN/MAX limits and trace defects to individual serial numbers.",
        "ผมพัฒนาระบบนี้คนเดียวทั้งฝั่งเว็บและเซิร์ฟเวอร์ระหว่างฝึกงาน และนำเสนอในกิจกรรม Kaizen ของโรงงาน ผู้ตรวจเลือกข้อมูลจากใบตรวจสอบ เปรียบเทียบค่ากับเกณฑ์ MIN/MAX และย้อนดูปัญหารายหมายเลขเครื่องได้",
      ),
      tag: t("Solo developer · Internship", "พัฒนาคนเดียว · โปรเจกต์ฝึกงาน"),
      repo: "cnc-inspection-trend-dashboard",
      demo: "https://cnc-inspection-portfolio-demo.vercel.app/",
    },
    {
      title: "Personal Portfolio",
      body: t(
        "A bilingual portfolio with theme switching, project previews and a single page that adapts to phone and desktop screens.",
        "พอร์ตโฟลิโอหน้าเดียว รองรับสองภาษา สลับธีมและดูรายละเอียดผลงานได้ทั้งบนมือถือและเดสก์ท็อป",
      ),
      tag: "React · TypeScript · Tailwind CSS",
      repo: "Mexnn-meen-profile",
    },
    {
      title: t("Word Game", "เกมทายคำ"),
      tag: "JavaScript · Firebase",
      icon: Gamepad2,
      body: t(
        "A browser word game backed by Firebase and deployed on Vercel. Open the game to try it or watch the original walkthrough.",
        "เกมทายคำบนเว็บ ใช้ Firebase และเผยแพร่ผ่าน Vercel ลองเล่นหรือชมวิดีโอสาธิตได้",
      ),
      repo: "word-game-2026",
      video: "1EAEMimubL",
      demo: "https://word-game-2026.vercel.app/",
    },
    {
      title: t("File Organizer", "โปรแกรมจัดไฟล์"),
      tag: "Python",
      icon: FolderTree,
      body: t(
        "A desktop utility with a graphical interface that sorts scattered files into folders by type.",
        "โปรแกรมบนคอมพิวเตอร์ที่มีหน้าจอให้เลือกจัดไฟล์ลงโฟลเดอร์ตามประเภทโดยอัตโนมัติ",
      ),
      video: "17rPWrM947",
    },
    {
      title: t("Volunteer Log", "ระบบเก็บกิจกรรม กยศ."),
      tag: "PHP · MySQL",
      icon: BookOpen,
      body: t(
        "Students can sign in, record volunteer activities for loan applications and upload or retrieve PDF evidence.",
        "นักศึกษาลงชื่อเข้าใช้ บันทึกกิจกรรมจิตอาสาเพื่อยื่น กยศ. อัปโหลดและดาวน์โหลดหลักฐาน PDF ได้",
      ),
      video: "1CQ1gjzA4k",
    },
    {
      title: t("Garden Shop", "พัฒนาการ์เด้นท์"),
      tag: "HTML · CSS",
      icon: Leaf,
      body: t(
        "A Thai-language storefront for Pattana Garden.",
        "หน้าเว็บไซต์ร้านพัฒนาการ์เด้นท์ภาษาไทย",
      ),
      repo: "shop",
    },
    {
      title: "Organic Admin",
      tag: "JavaScript",
      icon: PanelsTopLeft,
      body: t(
        "A Thai-language administration interface with a dedicated sign-in screen.",
        "ส่วนติดต่อผู้ดูแลระบบภาษาไทย พร้อมหน้าเข้าสู่ระบบสำหรับผู้ดูแล",
      ),
      repo: "my-admin",
    },
  ];
  const p = projects[active];
  const nav = {
    projects: t("Work", "ผลงาน"),
    design: t("Design", "งานออกแบบ"),
    skills: t("Skills", "ทักษะ"),
    about: t("About", "เกี่ยวกับ"),
    competitions: t("Awards", "รางวัล"),
    contact: t("Contact", "ติดต่อ"),
  };
  const heading = (n: number, s: string) => (
    <h2>
      <span>0{n} /</span> {s}
    </h2>
  );
  const chart = (
    <div className="chart">
      <b>{t("SAMPLE DATA", "ข้อมูลจำลอง")}</b>
      <div className="grid grid-cols-4 gap-1.5 mt-3">
        {[
          t("Inspected", "ตรวจแล้ว"),
          t("Pass rate", "ผ่าน"),
          t("Failed", "ไม่ผ่าน"),
          t("Cycle time", "ต่อรอบ"),
        ].map((label, i) => (
          <div key={label}>
            {label}
            <strong>{["2,840", "99.2%", "23", "38.6 s"][i]}</strong>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 700 95" aria-hidden="true">
        <defs>
          <linearGradient id="fill" x2="0" y2="1">
            <stop stopColor="#a891ff" stopOpacity=".6" />
            <stop offset="1" stopColor="#a891ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          fill="url(#fill)"
          d="M0 80 34 68 70 75 112 48 153 60 190 50 225 63 262 54 302 32 345 48 395 21 432 41 486 50 530 30 570 41 620 19 650 23 680 9 700 16V95H0Z"
        />
        <polyline
          fill="none"
          stroke="#bca5ff"
          strokeWidth="2"
          points="0,80 34,68 70,75 112,48 153,60 190,50 225,63 262,54 302,32 345,48 395,21 432,41 486,50 530,30 570,41 620,19 650,23 680,9 700,16"
        />
      </svg>
    </div>
  );
  return (
    <div className={light ? "light" : ""} id="home">
      <header
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <div className="wrap flex items-center justify-between">
          <Brand />
          <nav className={open ? "opened" : ""}>
            {Object.entries(nav).map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3 items-center">
            <button aria-pressed={!th} onClick={() => setTh(false)}>
              EN
            </button>
            <span className="opacity-50">/</span>
            <button aria-pressed={th} onClick={() => setTh(true)}>
              TH
            </button>
            <button
              className="theme"
              aria-label={t("Switch theme", "เปลี่ยนธีม")}
              onClick={() => setLight(!light)}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <button
              className="lg:hidden"
              aria-label={t("Menu", "เมนู")}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap" onClick={() => setOpen(false)}>
        <div className="hero">
          <div className="relative z-10">
            <div className="eyebrow">DEVELOPER & IT ENTHUSIAST</div>
            <h1>
              {t("Hi, I’m Meen.", "สวัสดีครับ ผมมีน")}
              <br />
              <em>Beyond the code.</em>
            </h1>
            <p>
              {t(
                "I build software for real-world problems, from inspection dashboards to everyday IT tools.",
                "ผมพัฒนาซอฟต์แวร์เพื่อแก้ปัญหาที่เจอจริง ตั้งแต่แดชบอร์ดตรวจชิ้นงานไปจนถึงเครื่องมือไอทีที่ใช้ทุกวัน",
              )}
            </p>
            <div className="actions">
              <a href="#projects">
                {t("Explore work", "ดูผลงาน")} <ArrowDown />
              </a>
              <a href="#about">
                {t("About me", "เกี่ยวกับผม")} <ArrowUpRight />
              </a>
            </div>
          </div>
          <img
            className="metal"
            src="./assets/v2/m.webp"
            alt=""
            width="773"
            height="564"
          />
        </div>
        <section id="projects">
          <div className="flex justify-between items-center">
            {heading(1, t("Selected work", "ผลงานเด่น"))}
            <a className="flex items-center" href={git + "?tab=repositories"}>
              GitHub <ArrowUpRight />
            </a>
          </div>
          <div className="cards">
            {projects.map(({ title, tag, icon: Icon }, i) => (
              <button
                aria-haspopup="dialog"
                onClick={() => {
                  select(i);
                  modal.current?.showModal();
                }}
                key={title}
                className={"card item" + i}
              >
                {Icon && <Icon size={34} />}
                <span className="flex justify-between gap-2 items-center">
                  {title}
                  <ArrowUpRight />
                </span>
                {i === 0 ? (
                  chart
                ) : i === 1 ? (
                  <img src="./assets/v2/wave.webp" alt="" />
                ) : (
                  <small>{tag}</small>
                )}
              </button>
            ))}
          </div>
        </section>
        <section id="design">
          {heading(2, nav.design)}
          <Design t={t} />
        </section>
        <section id="skills">
          {heading(3, nav.skills)}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-y-6 my-9">
            {[
              siTypescript,
              siJavascript,
              siReact,
              siTailwindcss,
              siGit,
              siGithub,
            ].map((icon) => (
              <div className="text-center" key={icon.title}>
                <svg
                  viewBox="0 0 24 24"
                  className="mx-auto mb-3 w-12 md:w-16"
                  fill={icon === siGithub ? "currentColor" : "#" + icon.hex}
                >
                  <path d={icon.path} />
                </svg>
                {icon.title}
              </div>
            ))}
          </div>
          <p className="text-center">
            HTML · CSS · Python · PHP · SQL · Excel · Word · PowerPoint · Canva
          </p>
        </section>
        <section id="about">
          {heading(4, t("About me", "เกี่ยวกับผม"))}
          <div className="grid md:grid-cols-2 items-center gap-5">
            <div>
              <h3>{t("Developer & IT enthusiast.", "นักพัฒนาและคนรักไอที")}</h3>
              <p>
                {t(
                  "I’m Slithnunt Siriyong, or Meen. I started coding because I wanted to know how websites worked. I also build PCs, install operating systems and troubleshoot hardware and software.",
                  "ผมชื่อ Slithnunt Siriyong เรียกว่ามีนก็ได้ครับ ผมเริ่มเขียนโค้ดเพราะอยากรู้ว่าเว็บไซต์ทำงานอย่างไร นอกจากพัฒนาเว็บแล้ว ผมยังประกอบคอม ติดตั้งระบบปฏิบัติการ และแก้ปัญหาฮาร์ดแวร์และซอฟต์แวร์ด้วยครับ",
                )}
              </p>
            </div>
            <img
              loading="lazy"
              className="keys"
              width="604"
              height="321"
              src="./assets/v2/keys.webp"
              alt=""
            />
          </div>
        </section>
        <section id="competitions">
          {heading(5, t("Education & awards", "การศึกษาและรางวัล"))}
          <p>
            {t(
              "Higher Vocational Certificate program in Business Computer · IRPC Technological College",
              "ปวส. คอมพิวเตอร์ธุรกิจ · วิทยาลัยเทคโนโลยีไออาร์พีซี",
            )}
          </p>
          <div className="grid sm:grid-cols-2 gap-5 mt-6">
            {["Mexn", "Meen"].map((name, i) => (
              <a
                key={name}
                className="award"
                href={fb + "p/" + ["1NsLqiSCnQ", "17xB7jKQA1"][i] + "/"}
              >
                <img
                  loading="lazy"
                  src={"./assets/jpeg/" + name + ".jpg"}
                  alt=""
                />
                <strong>
                  {i
                    ? t(
                        "3rd of 12 teams · Central & Eastern regions",
                        "อันดับ 3 จาก 12 ทีม · ภาคกลางและตะวันออก",
                      )
                    : t("1st place · Rayong", "ชนะเลิศ · จังหวัดระยอง")}{" "}
                  ↗
                </strong>
                <p>
                  {t(
                    "Digital Business Innovation · Gold standard",
                    "การพัฒนานวัตกรรมเทคโนโลยีธุรกิจดิจิทัล · ระดับเหรียญทอง",
                  )}
                </p>
              </a>
            ))}
          </div>
        </section>
        <section id="contact">
          {heading(6, nav.contact)}
          <h3>
            <em>{t("Let’s connect.", "มาคุยกันครับ")}</em>
          </h3>
          <div className="actions">
            <a href={git}>
              GitHub <ArrowUpRight />
            </a>
            <a download href="./assets/v2/Meen.pdf">
              {t("Résumé", "เรซูเม่")} <Download />
            </a>
          </div>
          <div className="flex gap-6 mt-6">
            <a href="https://www.facebook.com/profile.php?id=61580646897416">
              Facebook ↗
            </a>
            <a href="https://www.instagram.com/slithnunt/">Instagram ↗</a>
          </div>
        </section>
        <footer className="flex justify-between items-center">
          <Brand />
          <a className="flex" href="#home">
            {t("Back to top", "กลับขึ้นบน")}
            <ArrowUp />
          </a>
        </footer>
      </main>
      <dialog
        ref={modal}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <article>
          <button
            className="float-right"
            aria-label={t("Close", "ปิด")}
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          <small>{p.tag}</small>
          <h3 id="title">{p.title}</h3>
          <p>{p.body}</p>
          {active === 0 && (
            <>
              <p className="mt-4 text-sm">
                React · TypeScript · Recharts · Express · PostgreSQL · Prisma
              </p>
              {chart}
              <div className="mt-5 text-base">
                <strong>
                  {t(
                    "Demo only · ID / password",
                    "เฉพาะเดโม · รหัสผู้ใช้ / รหัสผ่าน",
                  )}
                </strong>
                <br />
                Viewer <code>11111 / 11111</code>
                <br />
                Admin <code>00000 / 00000</code>
              </div>
            </>
          )}
          <div className="actions">
            {p.demo && (
              <a href={p.demo}>
                {active === 0 ? t("Live demo", "ลองเดโม") : t("Play", "เล่นเกม")}{" "}
                ↗
              </a>
            )}
            {p.repo && <a href={git + "/" + p.repo}>GitHub ↗</a>}
            {p.video && (
              <a href={fb + "v/" + p.video + "/"}>{t("Video", "วิดีโอ")} ↗</a>
            )}
          </div>
        </article>
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
