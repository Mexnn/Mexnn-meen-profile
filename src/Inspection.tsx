import { useState } from "react";
// Synthetic examples only. No factory records or endpoints.
const samples = [
  10.01, 9.98, 10, 9.99, 10.02, 10.03, 10.01, 10.06, 10.02, 9.98, 9.97, 10.01,
];
const lower = 9.95,
  upper = 10.05;
const fails = (v: number) => v > upper || v < lower;
const count = samples.filter(fails).length;
const x = (i: number) => 54 + i * 36;
const y = (v: number) => 98 - (v - 10) * 1080;
const id = (i: number) => "D" + String(i + 1).padStart(2, "0");
export function Inspection({
  th,
  preview = false,
}: {
  th: boolean;
  preview?: boolean;
}) {
  const [mode, setMode] = useState(0);
  const [selected, pick] = useState(7);
  const t = (en: string, thai: string) => (th ? thai : en);
  const labels = [
    t("Measurements", "วิเคราะห์ผลการตรวจ"),
    t("OK / NG summary", "สรุปผล OK / NG"),
    t("Latest defects", "ติดตาม Defect ล่าสุด"),
  ];
  const value = samples[selected];
  return (
    <div className="inspection">
      <div className="dashboard">
        <div className="rail">
          <b>CNC Inspection</b>
          <div>Trend Dashboard</div>
          <div className="railTitle">▦　{t("Overview", "ภาพรวมการตรวจ")}</div>
          {[2, 0, 1].map((n) => (
            <div className={mode === n ? "current" : ""} key={n}>
              {labels[n]}
            </div>
          ))}
        </div>
        <div className="workspace">
          <div className="toolbar">
            <b>{labels[mode]}</b>
            <b>{t("Sample data", "ข้อมูลจำลอง")}</b>
          </div>
          <div className="paper">
            <div className="smallTitle">
              CENTER　 /　 DEMO　 ·　 12 {t("samples", "ชิ้น")}
            </div>
            <strong>
              {
                [
                  "Measurement Trend",
                  t("Inspection results", "ผลการตรวจ"),
                  t("Defect monitoring", "ติดตามผลตรวจรายชิ้น"),
                ][mode]
              }
            </strong>
            {mode === 0 ? (
              <>
                <div className="legend">
                  <b>━ Actual</b>
                  <b>┄ MIN</b>
                  <b>┄ MAX</b>
                  <b>◆ Outlier</b>
                </div>
                <svg
                  viewBox="0 0 474 198"
                  role="img"
                  aria-label={t(
                    "D08 exceeds the maximum by 0.01 mm",
                    "D08 สูงกว่าเกณฑ์บน 0.01 มม.",
                  )}
                >
                  {[10.05, 10.025, 10, 9.975, 9.95].map((v, i) => (
                    <g key={v}>
                      <text x="0" y={y(v) + 4}>
                        {v.toFixed(3)}
                      </text>
                      <path
                        d={"M48 " + y(v) + "H462"}
                        stroke={
                          i === 0 ? "#c17c2f" : i === 4 ? "#819bca" : "#dfe6f2"
                        }
                        strokeDasharray={i % 4 ? "" : "5 4"}
                        strokeWidth="1.6"
                      />
                    </g>
                  ))}
                  {samples.map((v, i) => (
                    <g key={i}>
                      {i > 0 && (
                        <line
                          x1={x(i - 1)}
                          y1={y(samples[i - 1])}
                          x2={x(i)}
                          y2={y(v)}
                          strokeWidth="2.6"
                          stroke={
                            fails(v) || fails(samples[i - 1])
                              ? "#c83250"
                              : "#1465d8"
                          }
                        />
                      )}
                      {fails(v) ? (
                        <path
                          fill="#c83250"
                          d={"M" + x(i) + " " + (y(v) - 7) + "l7 7-7 7-7-7z"}
                        />
                      ) : (
                        <circle
                          cx={x(i)}
                          cy={y(v)}
                          r="4.2"
                          fill="#1164d6"
                          stroke="white"
                        />
                      )}
                      <text x={x(i)} y="179" textAnchor="middle">
                        {id(i)}
                      </text>
                      {!preview && (
                        <rect
                          x={x(i) - 17}
                          y={4}
                          width="34"
                          height="190"
                          fill={selected === i ? "#387ad416" : "transparent"}
                          cursor="pointer"
                          onClick={() => pick(i)}
                        />
                      )}
                    </g>
                  ))}
                </svg>
              </>
            ) : mode === 1 ? (
              <div className="result">
                <div
                  className="donut"
                  style={{
                    background:
                      "conic-gradient(#17835b " +
                      (1 - count / samples.length) * 100 +
                      "%,#cd354d 0)",
                  }}
                >
                  <b>{samples.length}</b>
                </div>
                <div>
                  OK　{samples.length - count}
                  <br />
                  NG　{count}
                </div>
              </div>
            ) : (
              <div className="serials">
                {samples.map((v, i) => (
                  <button
                    key={i}
                    aria-pressed={selected === i}
                    onClick={() => pick(i)}
                    style={{ color: fails(v) ? "#b32940" : "#106645" }}
                  >
                    {id(i)}
                    <br />
                    {fails(v) ? "◆ NG" : "○ OK"}
                  </button>
                ))}
              </div>
            )}
          </div>
          {!preview && (
            <div className="reading">
              <label>
                {t("Serial", "หมายเลข")}{" "}
                <select
                  value={selected}
                  onChange={(e) => pick(Number(e.target.value))}
                >
                  {samples.map((_, i) => (
                    <option key={i} value={i}>
                      {id(i)}
                    </option>
                  ))}
                </select>
              </label>
              <b>
                {value.toFixed(2)} mm · {fails(value) ? "NG" : "OK"}
              </b>{" "}
              <div>MIN 9.95 / MAX 10.05 mm</div>
            </div>
          )}
        </div>
      </div>
      {!preview && (
        <div className="modes">
          {labels.map((label, n) => (
            <button
              key={label}
              aria-pressed={mode === n}
              onClick={() => setMode(n)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
