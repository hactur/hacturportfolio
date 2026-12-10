import React, { useEffect, useRef, useState } from "react";
import "./Comet.css";

export interface LanguageCometInfo {
  id: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
}

export interface CometProps {
  languages?: LanguageCometInfo[];
  onSelectLanguage?: (lang: LanguageCometInfo | null) => void;
  speedMultiplier?: number;
}

export const DEFAULT_LANGUAGE_COMETS: LanguageCometInfo[] = [
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend & Backend typé",
    summary:
      "Typage statique et architecture robuste sur Next.js, React et services Node.js (dont Payment-Bridge).",
    stack: ["Next.js", "React", "Node.js", "Prisma"],
  },
  {
    id: "php-laravel",
    name: "PHP / Laravel",
    category: "Application métier",
    summary:
      "Structuration API et logique métier pour la gestion clinique Klinik / cliniquedev avec MySQL.",
    stack: ["Laravel", "MySQL", "API REST"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Interfaces & Canvas 3D",
    summary:
      "Animations fluides, interactions temps réel, manipulation Canvas 2D et expériences web dynamiques.",
    stack: ["HTML5 / CSS3", "Canvas 2D", "ESNext"],
  },
  {
    id: "python",
    name: "Python",
    category: "IA, NLP & Automatisation",
    summary:
      "Expérimentations en machine learning, traitement du langage naturel (NLP), scripts et imagerie médicale.",
    stack: ["NLP", "Deep Learning", "Data"],
  },
  {
    id: "java",
    name: "Java",
    category: "POO & Architecture",
    summary:
      "Programmation orientée objet, structures de données et conception d'applications structurées.",
    stack: ["POO", "Backend", "Architecture"],
  },
  {
    id: "sql-supabase",
    name: "SQL & Supabase",
    category: "Bases de données",
    summary:
      "Modélisation relationnelle MySQL et solutions cloud/temps réel avec Supabase pour applications web.",
    stack: ["MySQL", "Supabase", "WampServer"],
  },
];

interface RunningComet {
  lang: LanguageCometInfo;
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  paused: boolean;
  delayTimer: number;
}

export const Comet: React.FC<CometProps> = ({
  languages = DEFAULT_LANGUAGE_COMETS,
  onSelectLanguage,
  speedMultiplier = 1,
}) => {
  const [selectedLang, setSelectedLang] = useState<LanguageCometInfo | null>(
    null
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const cometElsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const runningRef = useRef<RunningComet[]>([]);
  const hoveredIdRef = useRef<string | null>(null);
  const selectedIdRef = useRef<string | null>(null);

  hoveredIdRef.current = hoveredId;
  selectedIdRef.current = selectedLang?.id ?? null;

  const handleSelect = (lang: LanguageCometInfo | null) => {
    setSelectedLang(lang);
    onSelectLanguage?.(lang);
  };

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const resetComet = (c: RunningComet, index: number, initial: boolean) => {
      const angle = (22 * Math.PI) / 180; // Trajectoire diagonale vers le bas-droite
      const baseSpeed = (145 + (index % 3) * 38) * speedMultiplier;

      const startBandY =
        -height * 0.15 + ((index * 137) % Math.max(220, height * 0.65));
      const startBandX =
        -180 - ((index * 190) % Math.max(260, width * 0.45));

      c.x = startBandX;
      c.y = startBandY;
      c.vx = Math.cos(angle) * baseSpeed;
      c.vy = Math.sin(angle) * baseSpeed;
      c.opacity = 0;
      c.delayTimer = initial ? index * 1.35 : 0.4 + (index % 4) * 0.85;
    };

    runningRef.current = languages.map((lang, index) => {
      const c: RunningComet = {
        lang,
        x: -200,
        y: -100,
        vx: 140,
        vy: 55,
        opacity: 0,
        paused: false,
        delayTimer: 0,
      };
      resetComet(c, index, true);
      return c;
    });

    let rafId: number;
    let lastTime = performance.now();

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      for (let i = 0; i < runningRef.current.length; i++) {
        const c = runningRef.current[i];
        const el = cometElsRef.current[i];
        if (!el) continue;

        const isHovered = hoveredIdRef.current === c.lang.id;
        const isSelected = selectedIdRef.current === c.lang.id;

        if (c.delayTimer > 0) {
          c.delayTimer -= dt;
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        if (!isHovered && !isSelected) {
          c.x += c.vx * dt;
          c.y += c.vy * dt;
        }

        // Fondu d'entrée et de sortie en étoile filante
        const fadeIn = Math.min(1, Math.max(0, (c.x + 140) / 160));
        const fadeOutX = Math.max(0, 1 - (c.x - (vw - 80)) / 220);
        const fadeOutY = Math.max(0, 1 - (c.y - (vh - 40)) / 180);
        c.opacity = isHovered || isSelected ? 1 : Math.min(fadeIn, fadeOutX, fadeOutY);

        if (c.x > vw + 180 || c.y > vh + 140) {
          resetComet(c, i, false);
          el.style.opacity = "0";
          continue;
        }

        const scale = isHovered || isSelected ? 1.08 : 1;
        el.style.opacity = c.opacity.toFixed(3);
        el.style.pointerEvents = c.opacity > 0.15 ? "auto" : "none";
        el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(
          1
        )}px, 0) scale(${scale})`;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [languages, speedMultiplier]);

  return (
    <>
      <div className="comet-sky" aria-label="Comètes des langages">
        {languages.map((lang, idx) => {
          const isActive = selectedLang?.id === lang.id;
          return (
            <button
              key={lang.id}
              type="button"
              ref={(el) => {
                cometElsRef.current[idx] = el;
              }}
              className={`comet-item${isActive ? " is-active" : ""}`}
              onPointerEnter={() => setHoveredId(lang.id)}
              onPointerLeave={() =>
                setHoveredId((prev) => (prev === lang.id ? null : prev))
              }
              onClick={(e) => {
                e.stopPropagation();
                handleSelect(isActive ? null : lang);
              }}
            >
              <span className="comet-head" aria-hidden="true">
                <span className="comet-tail" />
              </span>
              <span className="comet-label">{lang.name}</span>
              <span className="comet-level">✦</span>
            </button>
          );
        })}
      </div>

      {selectedLang && (
        <aside
          className="comet-inspector"
          role="dialog"
          aria-label={`Détails sur ${selectedLang.name}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="comet-inspector-top">
            <span className="comet-inspector-badge">
              Comète · {selectedLang.category}
            </span>
            <button
              type="button"
              className="comet-inspector-close"
              onClick={() => handleSelect(null)}
            >
              Fermer ✕
            </button>
          </div>
          <h3>{selectedLang.name}</h3>
          <p>{selectedLang.summary}</p>
          <div className="comet-inspector-tags">
            {selectedLang.stack.map((item) => (
              <span key={item} className="comet-inspector-tag">
                {item}
              </span>
            ))}
          </div>
        </aside>
      )}
    </>
  );
};

export default Comet;