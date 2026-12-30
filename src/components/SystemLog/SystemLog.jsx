import { useEffect, useState } from "react";
import styles from "./SystemLog.module.css";

const Script = [
  { text: "System initialized.", delay: 500 },
  { text: "Archive connection established.", delay: 1000 },
  { text: "3 active projects detected.", delay: 1000 },
  { text: "External connection available.", delay: 2000 },
  { text: "Incoming transmission detected.", delay: 4000, gap: true },
  { text: "Source unidentified.", delay: 1000 },
  { text: "Message partially recovered.", delay: 1000 },
  { text: "> SIGNAL LOST", delay: 2000, gap: true, noTime: true },
];

export default function SystemLog() {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    if (lines.length >= Script.length) return;

    const next = Script[lines.length];
    const timer = setTimeout(() => {
      const time = new Date().toLocaleTimeString("en-GB");
      setLines((prev) => [...prev, { ...next, time }]);
    }, next.delay);

    return () => clearTimeout(timer);
  }, [lines.length]);

  return (
    <div className={styles.log}>
      <p>NEON FORGE // SYSTEM LOG</p>
      <p>-----------------------------</p>
      {lines.map((line) => (
        <p key={line.text} className={line.gap ? styles.gap : undefined}>
          {line.noTime ? line.text : `[${line.time}] ${line.text}`}
        </p>
      ))}
    </div>
  );
}