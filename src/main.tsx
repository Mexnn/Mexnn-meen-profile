import { Inspection } from "./Inspection";
import { openOverlay } from "./overlay";
import "./inspect.css";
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
  const [th, setTh] = useState(true),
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
    competitions: t("Education", "การศึกษา"),
    contact: t("Contact", "ติดต่อ"),
  };
  const heading = (n: number, s: string) => (
    <h2>
      <span>0{n} /</span> {s}
    </h2>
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
            <button aria-pressed={th} onClick={() => setTh(true)}>
              TH
            </button>
            <span className="opacity-50">/</span>{" "}
            <button aria-pressed={!th} onClick={() => setTh(false)}>
              EN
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
            <div className="eyebrow">
              {t("WEB DEVELOPMENT & IT SUPPORT", "พัฒนาเว็บไซต์และสนับสนุนงานไอที")}
            </div>
            <h1>
              {t("Hi, I’m Meen.", "สวัสดีครับ ผมมีน")}
              <br />
              <em>{t("Beyond the code.", "จากโค้ดสู่หน้างาน")}</em>
            </h1>
            <p>
              {t(
                "During my internship at KOBELCO, I built a CNC inspection dashboard, contributed to an RFID system and designed guides for operators.",
                "ผมพัฒนาเว็บวิเคราะห์ผลตรวจ CNC ร่วมพัฒนาระบบ RFID และออกแบบคู่มือให้ทีมหน้างานระหว่างฝึกงานที่ KOBELCO",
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
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
              href={git + "?tab=repositories"}
            >
              GitHub <ArrowUpRight />
            </a>
          </div>
          <div className="cards">
            {projects.map(({ title, tag, icon: Icon }, i) => (
              <button
                aria-haspopup="dialog"
                onClick={(e) =>
                  openOverlay(modal.current, e.currentTarget, () => select(i))
                }
                key={title}
                className={"card item" + i}
              >
                {Icon && <Icon size={34} />}
                <span className="flex justify-between gap-2 items-center">
                  {title}
                  <ArrowUpRight />
                </span>
                {i === 0 ? (
                  <Inspection th={th} preview />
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
          <dl className="toolset">
            {[
              [
                t("Web development", "พัฒนาเว็บ"),
                "TypeScript · JavaScript · React · HTML · CSS · Tailwind CSS",
              ],
              [
                t("Server & data", "เซิร์ฟเวอร์และฐานข้อมูล"),
                "Node.js · Express · PostgreSQL · Prisma · SQL · PHP",
              ],
              [
                t("Testing & automation", "ทดสอบและพัฒนาเครื่องมือ"),
                "Vitest · Python · Git · GitHub",
              ],
              [
                t("IT support & design", "งานไอทีและออกแบบ"),
                "Windows · Join Domain · Word · Excel · PowerPoint · Canva",
              ],
            ].map(([label, items]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="about">
          {heading(4, t("About & experience", "เกี่ยวกับผมและประสบการณ์"))}
          <div className="profile">
            <div>
              <small>
                {t("Rayong, Thailand", "ระยอง ประเทศไทย")}　/　IT Support & Web
                Development
              </small>
              <h3>{t("Slithnunt Siriyong", "ศลิษฏ์นันท์ ศิริยงค์")}</h3>
              <p>
                {t(
                  "I’m Meen, a second-year vocational student studying digital business technology. During my IT internship, I worked with both the people who use the software and the systems behind it, from setting up laptops to building an inspection dashboard.",
                  "ผมมีน นักศึกษา ปวส. ปี 2 สาขาเทคโนโลยีธุรกิจดิจิทัล ระหว่างฝึกงานผมได้ทำงานทั้งกับผู้ใช้งานและระบบเบื้องหลัง ตั้งแต่เตรียมเครื่องให้พนักงาน ไปจนถึงพัฒนาเว็บให้ทีมตรวจสอบคุณภาพดูแนวโน้มของชิ้นงาน CNC",
                )}
              </p>
              <ul>
                {[
                  t("Quick learner", "เรียนรู้เร็ว"),
                  t("Punctual", "ตรงต่อเวลา"),
                  t("Troubleshooting", "แก้ปัญหาเฉพาะหน้า"),
                  t("Teamwork", "ทำงานเป็นทีม"),
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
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
          <div className="experience">
            <small>
              {t(
                "IT / ITS Internship · 18 May 2026 – 29 Jan 2027",
                "ฝึกงานแผนก IT / ITS · 18 พ.ค. 2569 – 29 ม.ค. 2570",
              )}
            </small>
            <h4>KOBELCO Construction Machinery Southeast Asia Co., Ltd.</h4>
            <div>
              {[
                [
                  t("Software development", "พัฒนาระบบ"),
                  t(
                    "I built and tested the CNC dashboard independently and presented it at Kaizen. I also extended the team’s RFID tools for the reader, handheld and web.",
                    "ผมออกแบบ เขียน และทดสอบแดชบอร์ด CNC คนเดียว พร้อมนำเสนอในกิจกรรม Kaizen และร่วมพัฒนาต่อยอดระบบ RFID ทั้งเครื่องอ่าน แอปบนเครื่องพกพา และเว็บ",
                  ),
                ],
                [
                  t("IT support", "สนับสนุนผู้ใช้งาน"),
                  t(
                    "I installed Windows and applications, joined laptops to the domain and handed them over to staff. I also diagnosed printer issues and replaced RAM.",
                    "ผมเตรียมเครื่องให้พนักงาน ตั้งแต่ลง Windows และโปรแกรม เชื่อมเครื่องเข้าโดเมน ไปจนถึงส่งมอบเครื่อง รวมถึงแก้ปัญหาเครื่องพิมพ์และเปลี่ยน RAM",
                  ),
                ],
                [
                  t("CSR & Compliance Day", "กิจกรรม CSR และ Compliance Day"),
                  t(
                    "I helped plan student activities and run the booth. For Compliance Day I assembled and tested the Game Box and showed staff how to play.",
                    "ผมช่วยวางแผนเกมและดูแลบูธให้นักเรียนในงาน CSR ส่วนงาน Compliance Day ผมประกอบและทดสอบ Game Box พร้อมสาธิตวิธีเล่นให้พนักงาน",
                  ),
                ],
              ].map(([label, body]) => (
                <div key={label}>
                  <strong>{label}</strong>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="competitions">
          {heading(5, t("Education & awards", "การศึกษาและรางวัล"))}
          <div className="education">
            <div>
              <small>
                {t(
                  "Higher Vocational Certificate · Dual program",
                  "ปวส. · ระบบทวิภาคี",
                )}
              </small>
              <h4>{t("Digital Business Technology", "เทคโนโลยีธุรกิจดิจิทัล")}</h4>
              <p>{t("IRPC Technological College", "วิทยาลัยเทคโนโลยีไออาร์พีซี")}</p>
            </div>
            <div className="grade">
              <small>{t("Cumulative GPA", "เกรดเฉลี่ยสะสม")}</small>
              <strong>3.89</strong>
            </div>
            <div>
              <small>{t("Vocational Certificate", "ปวช.")}</small>
              <h4>{t("Electrical Power", "ไฟฟ้ากำลัง")}</h4>
              <p>
                {t(
                  "Taksin Rayong Vocational College",
                  "วิทยาลัยอาชีวศึกษาตากสินระยอง",
                )}
              </p>
            </div>
          </div>
          <h4 className="mt-8 text-xl font-semibold">
            {t(
              "Digital Business Innovation · Team awards",
              "รางวัลประเภททีม · นวัตกรรมเทคโนโลยีธุรกิจดิจิทัล",
            )}
          </h4>
          <div className="grid sm:grid-cols-2 gap-5 mt-6">
            {["Mexn", "Meen"].map((name, i) => (
              <a
                target="_blank"
                rel="noopener noreferrer"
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
                        "3rd place · Regional team competition",
                        "รองชนะเลิศอันดับ 2 · ระดับภาค",
                      )
                    : t(
                        "1st place · Rayong",
                        "ชนะเลิศเหรียญทอง · จังหวัดระยอง",
                      )}{" "}
                  <ArrowUpRight className="inline-block" size={18} />
                </strong>
                <p>
                  {t(
                    "Academic year 2025 · View event",
                    "ปีการศึกษา 2568 · ดูกิจกรรม",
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
          <p>
            {t(
              "Available for work after graduation.",
              "พร้อมเริ่มงานหลังจบการศึกษา",
            )}
          </p>
          <div className="actions">
            <a target="_blank" rel="noopener noreferrer" href={git}>
              GitHub <ArrowUpRight />
            </a>
          </div>
          <div className="flex gap-6 mt-6">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.facebook.com/profile.php?id=61580646897416"
            >
              Facebook <ArrowUpRight className="inline-block" size={18} />
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/slithnunt/"
            >
              Instagram <ArrowUpRight className="inline-block" size={18} />
            </a>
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
        className={active === 0 ? "caseStudy" : ""}
        aria-labelledby="title"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <article>
          <button
            className="closeCase"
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
              <p className="my-4">
                {t(
                  "Choose a serial number to check its reading, then switch views to see how an outlier appears in the inspection summary. All data below is simulated.",
                  "เลือกหมายเลขชิ้นงานเพื่อดูค่าที่วัดได้ แล้วสลับมุมมองเพื่อดูว่าชิ้นที่เกินเกณฑ์ปรากฏในผลสรุปอย่างไร ตัวเลขทั้งหมดเป็นข้อมูลจำลอง",
                )}
              </p>
              <Inspection th={th} />
              <p className="mt-4">
                {t(
                  "I also implemented role-based access, scheduled inspection data sync and a log for reviewing sync history.",
                  "ผมพัฒนาระบบแบ่งสิทธิ์ผู้ดูแลและผู้ชม ตั้งเวลาซิงค์ข้อมูลผลตรวจ และทำหน้าประวัติให้ตรวจสอบการซิงค์ย้อนหลังได้",
                )}
              </p>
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
              <a target="_blank" rel="noopener noreferrer" href={p.demo}>
                {active === 0 ? t("Live demo", "ลองเดโม") : t("Play", "เล่นเกม")}{" "}
                <ArrowUpRight className="inline-block" size={18} />
              </a>
            )}
            {p.repo && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={git + "/" + p.repo}
              >
                GitHub <ArrowUpRight className="inline-block" size={18} />
              </a>
            )}
            {p.video && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={fb + "v/" + p.video + "/"}
              >
                {t("Video", "วิดีโอ")}{" "}
                <ArrowUpRight className="inline-block" size={18} />
              </a>
            )}
          </div>
        </article>
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
