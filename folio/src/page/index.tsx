import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Singulaportofolio.css";

interface StageItem {
  title: string;
  desc: string;
}

interface StageModule {
  lead: string;
  items: StageItem[];
  tags: string[];
}

interface Stage {
  tag: string;
  title: string;
  desc: string;
  finalX: number;
  finalY: number;
  triggerZ: number;
  turns: number;
  module: StageModule;
}

interface NodePhysics {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotZ: number;
  opacity: number;
  blur: number;
  initialized: boolean;
}

interface Particle {
  angle: number;
  radius: number;
  angularSpeed: number;
  radialSpeed: number;
  size: number;
  tint: string;
}

interface AsteroidVertex {
  angle: number;
  r: number;
}

interface AsteroidRock {
  x: number;
  y: number;
  size: number;
  rot: number;
  rotSpeed: number;
  bobPhase: number;
  vertices: AsteroidVertex[];
}

interface TetherPair {
  anchorX: number;
  anchorY: number;
  rock: AsteroidRock;
}

interface RadarBlip {
  index: number;
  x: number;
  y: number;
}

interface FormStatus {
  type: "idle" | "error" | "success";
  text: string;
}

const CONTACT_ENDPOINT = ""; // Renseignez ici votre URL d'API / webhook pour un envoi réel

const STAGES: Stage[] = [
  {
    tag: "Section 01",
    title: "À Propos",
    desc: "Kamga Wabo Pascal (Hactur) — Développeur full-stack, étudiant en génie civil & studio HACTUR à Douala.",
    finalX: -320,
    finalY: -155,
    triggerZ: 160,
    turns: 1.15,
    module: {
      lead: "Parcours croisant génie civil, ingénierie logicielle et création graphique/web sous le studio HACTUR à Douala.",
      items: [
        {
          title: "Parcours & Vision",
          desc: "Étudiant en génie civil après un parcours en génie logiciel ; approche pragmatique orientée fiabilité terrain.",
        },
        {
          title: "Studio HACTUR",
          desc: "Création de logos, chartes graphiques, supports promotionnels et sites vitrines (hactur.vercel.app).",
        },
        {
          title: "Philosophie",
          desc: "Allier clarté technique, résilience locale et esthétique soignée sans complexité superflue.",
        },
      ],
      tags: ["Douala, Cameroun", "Full-Stack", "Génie Civil", "hactur.vercel.app"],
    },
  },
  {
    tag: "Section 02",
    title: "Projets",
    desc: "Klinik (gestion clinique), Payment-Bridge, Arthur AI, Kamwa’s AI et marques HACTUR.",
    finalX: 320,
    finalY: -125,
    triggerZ: 560,
    turns: -1.25,
    module: {
      lead: "Projets réalisés, en cours d'architecture ou expérimentaux — présentés ici exclusivement dans la section Projets.",
      items: [
        {
          title: "Klinik / cliniquedev",
          desc: "Application de gestion hospitalière (réception, constantes, suivi) en Next.js, Laravel et MySQL pour réseau local (données fictives en démo).",
        },
        {
          title: "Payment-Bridge",
          desc: "Service backend Node.js / TypeScript (Prisma, Docker, files d'attente) en cours d'architecture pour connecter des applications aux intégrateurs de paiement.",
        },
        {
          title: "Arthur AI & Kamwa’s AI",
          desc: "Prototype d'assistant orienté langues parlées au Cameroun (Arthur) et projet agricole Next.js/Supabase (Kamwa’s AI).",
        },
        {
          title: "Écosystème Wabski & HACTUR",
          desc: "Identités visuelles et supports pour Wabski (Corporation, Coop, Fun, Bank), BOX'N'ROLL, Valfrik Partners et Sentinel.",
        },
      ],
      tags: ["Next.js", "Laravel", "MySQL", "Node.js", "TypeScript", "Docker"],
    },
  },
  {
    tag: "Section 03",
    title: "Compétences",
    desc: "HTML/CSS/JS, TypeScript, Next.js, Laravel, Node.js, Python, Java, MySQL, Supabase & Design.",
    finalX: -300,
    finalY: 165,
    triggerZ: 960,
    turns: 1.35,
    module: {
      lead: "Compétences techniques et créatives mobilisées sur les projets web, applicatifs et de marque.",
      items: [
        {
          title: "Développement Web & Applicatif",
          desc: "HTML/CSS, JavaScript, TypeScript, React, Next.js, PHP/Laravel, Node.js, Python et Java.",
        },
        {
          title: "Données & Architecture",
          desc: "MySQL, Supabase, Prisma, APIs et structuration modulaire de services.",
        },
        {
          title: "Design & Identité Visuelle",
          desc: "Création de logos, flyers, chartes et interfaces avec Adobe 2025 et Canva.",
        },
      ],
      tags: ["TypeScript", "Next.js", "Laravel", "MySQL", "Supabase", "Adobe 2025"],
    },
  },
  {
    tag: "Section 04",
    title: "IA & Sécurité",
    desc: "Modèles locaux via Ollama (Llama 3.2, Phi-3), NLP, deep learning et sécurité (AES-256).",
    finalX: 325,
    finalY: 145,
    triggerZ: 1360,
    turns: -1.35,
    module: {
      lead: "Expérimentations locales et études techniques autour des LLM hors-ligne, du NLP et de la sécurité.",
      items: [
        {
          title: "LLM Locaux Hors-Ligne",
          desc: "Exécution locale de Llama 3.2 et Phi-3 via Ollama sur Windows pour des expérimentations hors connexion.",
        },
        {
          title: "NLP & Imagerie Médicale",
          desc: "Étude des bases du machine learning, du traitement du langage et de structures de projets deep learning.",
        },
        {
          title: "Sécurité Informatique",
          desc: "Étude des mécanismes de ransomware, chiffrement AES-256 et bonnes pratiques de sécurité opérationnelle.",
        },
      ],
      tags: ["Ollama", "Llama 3.2", "Phi-3", "NLP", "AES-256"],
    },
  },
  {
    tag: "Section 05",
    title: "Repères & Parcours",
    desc: "Collaborations techniques, missions terrain et exploration continue à Douala.",
    finalX: 0,
    finalY: 0,
    triggerZ: 1760,
    turns: 1.5,
    module: {
      lead: "Aperçu factuel du contexte de travail, des collaborations et de la démarche continue.",
      items: [
        {
          title: "Travail Collaboratif",
          desc: "Développement et revue de branches/tickets sur cliniquedev en collaboration avec Thierry.",
        },
        {
          title: "Environnement & Outils",
          desc: "VS Code, GitHub, Vercel, WampServer, postes Windows et Infinix Note 40.",
        },
        {
          title: "Continuation vers Contact",
          desc: "Poursuivez le scroll après cette carte pour dilater le trou noir et ouvrir la section Contact.",
        },
      ],
      tags: ["GitHub", "Vercel", "Collaboration", "Douala"],
    },
  },
];

const CONFIG = {
  maxDepth: 2650,
  cardsEndZ: 1950,
  contactRevealZ: 2480,
  scrollSensitivity: 0.78,
  keyStep: 140,
  lerpRate: 8.5,
  nodeLerpRate: 6.2,
  particleCount: 240,
};

function clampDepth(val: number): number {
  return Math.max(0, Math.min(CONFIG.maxDepth, val));
}

function createAsteroidShape(seed: number): AsteroidVertex[] {
  const vertices: AsteroidVertex[] = [];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const jitter =
      0.68 + Math.sin(seed * 13.7 + i * 2.4) * 0.22 + Math.cos(i * 3.1) * 0.14;
    vertices.push({ angle, r: jitter });
  }
  return vertices;
}

export const Folio: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number>(-1);
  const [contactVisible, setContactVisible] = useState<boolean>(false);
  const [badgeInfo, setBadgeInfo] = useState<{ text: string; locked: boolean }>({
    text: "Live",
    locked: false,
  });

  // États du formulaire de contact
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>({ type: "idle", text: "" });

  // Refs DOM & Canvas
  const cosmosCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const radarCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLElement | null)[]>([]);
  const freeItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tetherPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const tetherDotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const depthFillRef = useRef<HTMLDivElement | null>(null);
  const depthValRef = useRef<HTMLSpanElement | null>(null);

  // Refs d'état temps réel (pour éviter les re-renders à 60 FPS)
  const engineRef = useRef({
    targetZ: 0,
    currentZ: 0,
    velocity: 0,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    hoveredIndex: -1,
    selectedIndex: -1,
    focusLocked: false,
    blackHoleShiftX: 0,
    paused: false,
    reducedMotion:
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false,
  });

  const viewRef = useRef({ width: 0, height: 0, cx: 0, cy: 0, scale: 1 });
  const tetherPairsRef = useRef<TetherPair[]>([]);
  const radarBlipsRef = useRef<RadarBlip[]>([]);

  const nodesPhysicsRef = useRef<NodePhysics[]>(
    STAGES.map(() => ({
      x: 0,
      y: 0,
      z: -750,
      scale: 0.06,
      rotZ: 0,
      opacity: 0,
      blur: 7,
      initialized: false,
    }))
  );

  const particlesRef = useRef<Particle[]>(
    Array.from({ length: CONFIG.particleCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 65 + Math.random() * 650,
      angularSpeed: 0.004 + Math.random() * 0.009,
      radialSpeed: 18 + Math.random() * 42,
      size: 1 + Math.random() * 2,
      tint: Math.random() > 0.35 ? "0, 240, 255" : "0, 255, 136",
    }))
  );

  const syncBadge = useCallback(() => {
    const st = engineRef.current;
    if (st.selectedIndex !== -1) {
      setBadgeInfo({ text: "Orbite Libre", locked: true });
    } else if (st.currentZ >= CONFIG.contactRevealZ) {
      setBadgeInfo({ text: "Singularité", locked: true });
    } else {
      setBadgeInfo({
        text: st.focusLocked ? "Stabilisé" : "Live",
        locked: st.focusLocked,
      });
    }
  }, []);

  const recalculateAnchors = useCallback(() => {
    freeItemRefs.current.forEach((el, idx) => {
      const pair = tetherPairsRef.current[idx];
      if (!el || !pair) return;
      const rect = el.getBoundingClientRect();
      pair.anchorX = rect.left - 4;
      pair.anchorY = rect.top + 14;
    });
  }, []);

  const openModule = useCallback(
    (index: number) => {
      const stage = STAGES[index];
      if (!stage) return;

      engineRef.current.selectedIndex = index;
      engineRef.current.focusLocked = true;
      engineRef.current.targetZ = clampDepth(stage.triggerZ + 190);

      tetherPairsRef.current = stage.module.items.map((_, idx) => ({
        anchorX: 0,
        anchorY: 0,
        rock: {
          x: 0,
          y: 0,
          size: 13 + (idx % 3) * 4,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (idx % 2 === 0 ? 1 : -1) * (0.25 + idx * 0.08),
          bobPhase: idx * 1.9,
          vertices: createAsteroidShape(index * 10 + idx + 1),
        },
      }));

      setSelectedIndex(index);
      syncBadge();
    },
    [syncBadge]
  );

  const closeModule = useCallback(() => {
    if (engineRef.current.selectedIndex === -1) return;
    engineRef.current.selectedIndex = -1;
    engineRef.current.focusLocked = false;
    tetherPairsRef.current = [];
    setSelectedIndex(-1);
    syncBadge();
  }, [syncBadge]);

  // Recalculer les points d'ancrage SVG dès que l'exploration libre s'affiche
  useEffect(() => {
    if (selectedIndex !== -1) {
      const raf = requestAnimationFrame(() => {
        recalculateAnchors();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [selectedIndex, recalculateAnchors]);

  // Gestion des événements globaux (clavier, molette, tactile, pointeur, resize)
  useEffect(() => {
    const handleResize = () => {
      const canvas = cosmosCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      viewRef.current.width = window.innerWidth;
      viewRef.current.height = window.innerHeight;
      viewRef.current.cx = viewRef.current.width / 2;
      viewRef.current.cy = viewRef.current.height / 2;
      viewRef.current.scale = Math.min(1, Math.max(0.55, viewRef.current.width / 1100));

      canvas.width = Math.floor(viewRef.current.width * dpr);
      canvas.height = Math.floor(viewRef.current.height * dpr);
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      recalculateAnchors();
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const handlePointerDown = (e: PointerEvent) => {
      if (engineRef.current.selectedIndex === -1) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(".node")) return;
      if (target.closest("#hud") || target.closest("#radar-panel")) return;
      closeModule();
    };

    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (engineRef.current.selectedIndex !== -1 && target?.closest("#free-content")) return;
      if (
        engineRef.current.currentZ >= CONFIG.contactRevealZ &&
        target?.closest("#contact-overlay") &&
        e.deltaY > 0
      ) {
        return;
      }

      if (engineRef.current.selectedIndex !== -1) closeModule();
      engineRef.current.focusLocked = false;
      engineRef.current.targetZ = clampDepth(
        engineRef.current.targetZ + e.deltaY * CONFIG.scrollSensitivity
      );
      syncBadge();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModule();
        return;
      }

      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        closeModule();
        engineRef.current.focusLocked = false;
        engineRef.current.targetZ = clampDepth(engineRef.current.targetZ + CONFIG.keyStep);
        syncBadge();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        closeModule();
        engineRef.current.focusLocked = false;
        engineRef.current.targetZ = clampDepth(engineRef.current.targetZ - CONFIG.keyStep);
        syncBadge();
      } else if (e.key === "r" || e.key === "R") {
        closeModule();
        engineRef.current.focusLocked = false;
        engineRef.current.targetZ = 0;
        syncBadge();
      } else if (e.key >= "1" && e.key <= String(STAGES.length)) {
        openModule(Number(e.key) - 1);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      engineRef.current.targetMouseX =
        (e.clientX / Math.max(1, viewRef.current.width) - 0.5) * 2;
      engineRef.current.targetMouseY =
        (e.clientY / Math.max(1, viewRef.current.height) - 0.5) * 2;
    };

    let lastTouchY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (engineRef.current.selectedIndex !== -1 && target?.closest("#free-content")) return;
      const y = e.touches[0].clientY;
      const delta = lastTouchY - y;
      lastTouchY = y;
      if (Math.abs(delta) > 8 && engineRef.current.selectedIndex !== -1) closeModule();
      engineRef.current.focusLocked = false;
      engineRef.current.targetZ = clampDepth(engineRef.current.targetZ + delta * 1.7);
      syncBadge();
    };

    const handleVisibilityChange = () => {
      engineRef.current.paused = document.hidden;
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [closeModule, openModule, recalculateAnchors, syncBadge]);

  // Boucle d'animation principale (Canvas, Physique 3D, Radar)
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    let prevContactVisible = false;

    const getTargetNodeState = (
      stage: Stage,
      index: number,
      currentZ: number,
      viewportScale: number
    ) => {
      const st = engineRef.current;
      const view = viewRef.current;

      if (st.selectedIndex !== -1) {
        if (st.selectedIndex === index) {
          const isMobile = view.width <= 820;
          const dockX = isMobile ? 0 : -Math.min(view.width * 0.32, 420);
          const dockY = isMobile ? -view.height * 0.3 : 0;
          return {
            x: dockX,
            y: dockY,
            z: 30,
            scale: 1,
            rotZ: 0,
            opacity: 1,
            blur: 0,
            interactive: true,
          };
        } else {
          return {
            x: stage.finalX * 0.35,
            y: stage.finalY * 0.35,
            z: -620,
            scale: 0.55,
            rotZ: 0,
            opacity: 0.05,
            blur: 7,
            interactive: false,
          };
        }
      }

      const relZ = currentZ - stage.triggerZ;
      const rawT = (relZ + 260) / 460;
      const t = Math.max(0, Math.min(1, rawT));

      const ease = 1 - Math.pow(1 - t, 3);
      const angle = (1 - ease) * Math.PI * 2 * stage.turns;

      const targetX = stage.finalX * viewportScale;
      const targetY = stage.finalY * viewportScale;

      const spiralFactor = Math.pow(ease, 1.15);
      const bx = targetX * spiralFactor;
      const by = targetY * spiralFactor;

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const x = bx * cosA - by * sinA;
      const y = bx * sinA + by * cosA;

      const z = -750 * (1 - ease) + Math.max(0, relZ - 190) * 1.18;
      const scale = 0.06 + ease * 0.94;

      let opacity = ease;
      if (z > 300) {
        opacity = Math.max(0, 1 - (z - 300) / 240);
      }

      const blur = (1 - ease) * 7;
      const rotZ = (1 - ease) * 55 * Math.sign(stage.turns || 1);

      return {
        x,
        y,
        z,
        scale,
        rotZ,
        opacity,
        blur,
        interactive: opacity > 0.35,
      };
    };

    const drawAsteroid = (
      ctx: CanvasRenderingContext2D,
      rock: AsteroidRock,
      timeSec: number
    ) => {
      ctx.save();
      ctx.translate(rock.x, rock.y);
      ctx.rotate(rock.rot + timeSec * rock.rotSpeed);

      const glow = ctx.createRadialGradient(
        0,
        0,
        rock.size * 0.2,
        0,
        0,
        rock.size * 2.2
      );
      glow.addColorStop(0, "rgba(0, 240, 255, 0.25)");
      glow.addColorStop(1, "rgba(2, 3, 8, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, rock.size * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      rock.vertices.forEach((v, i) => {
        const px = Math.cos(v.angle) * rock.size * v.r;
        const py = Math.sin(v.angle) * rock.size * v.r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();

      const rockGrad = ctx.createLinearGradient(
        -rock.size,
        -rock.size,
        rock.size,
        rock.size
      );
      rockGrad.addColorStop(0, "#2b3e5c");
      rockGrad.addColorStop(0.5, "#141e33");
      rockGrad.addColorStop(1, "#070b14");
      ctx.fillStyle = rockGrad;
      ctx.fill();

      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(0, 240, 255, 0.65)";
      ctx.stroke();
      ctx.restore();
    };

    const updateAsteroidsAndTethers = (
      ctx: CanvasRenderingContext2D,
      timeSec: number,
      alpha: number
    ) => {
      const st = engineRef.current;
      const view = viewRef.current;
      const pairs = tetherPairsRef.current;

      if (st.selectedIndex === -1 || pairs.length === 0) return;

      for (let i = 0; i < pairs.length; i++) {
        const pair = pairs[i];
        const { rock, anchorX, anchorY } = pair;
        const pathEl = tetherPathRefs.current[i];
        const dotEl = tetherDotRefs.current[i];

        if ((!anchorX && !anchorY) || !pathEl || !dotEl) continue;

        const offsetX = view.width > 820 ? -85 - (i % 2) * 32 : -42;
        const floatY = st.reducedMotion
          ? 0
          : Math.sin(timeSec * 1.4 + rock.bobPhase) * 8;
        const floatX = st.reducedMotion
          ? 0
          : Math.cos(timeSec * 1.1 + rock.bobPhase) * 6;

        const targetX = Math.max(40, anchorX + offsetX + floatX);
        const targetY = anchorY + (i % 2 === 0 ? -12 : 12) + floatY;

        if (rock.x === 0 && rock.y === 0) {
          rock.x = targetX;
          rock.y = targetY;
        } else {
          rock.x += (targetX - rock.x) * alpha;
          rock.y += (targetY - rock.y) * alpha;
        }

        drawAsteroid(ctx, rock, timeSec);

        const midX = (rock.x + anchorX) / 2;
        pathEl.setAttribute(
          "d",
          `M ${rock.x.toFixed(1)} ${rock.y.toFixed(1)} L ${midX.toFixed(1)} ${anchorY.toFixed(1)} L ${anchorX.toFixed(1)} ${anchorY.toFixed(1)}`
        );
        dotEl.setAttribute("cx", anchorX.toFixed(1));
        dotEl.setAttribute("cy", anchorY.toFixed(1));
      }
    };

    const renderCosmos = (timeMs: number, dt: number, nodeAlpha: number) => {
      const canvas = cosmosCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const st = engineRef.current;
      const view = viewRef.current;

      ctx.fillStyle = "rgba(2, 3, 8, 0.26)";
      ctx.fillRect(0, 0, view.width, view.height);

      const targetShiftX =
        st.selectedIndex !== -1 && view.width > 820 ? -view.width * 0.32 : 0;
      st.blackHoleShiftX += (targetShiftX - st.blackHoleShiftX) * nodeAlpha;

      const centerX = view.cx + st.blackHoleShiftX - st.mouseX * 32 * view.scale;
      const centerY = view.cy - st.mouseY * 32 * view.scale;

      const maxScreenRadius = Math.hypot(view.width, view.height) * 1.05;

      const normalRatio = Math.min(1, st.currentZ / CONFIG.cardsEndZ);
      let coreRadius =
        (54 +
          normalRatio * 34 +
          (st.reducedMotion ? 0 : Math.sin(timeMs * 0.003) * 2.5)) *
        view.scale;

      if (st.currentZ > CONFIG.cardsEndZ) {
        const engulfProgress = Math.min(
          1,
          (st.currentZ - CONFIG.cardsEndZ) /
            (CONFIG.contactRevealZ - CONFIG.cardsEndZ)
        );
        const easedEngulf = Math.pow(engulfProgress, 2.2);
        coreRadius += easedEngulf * maxScreenRadius;
      }

      const aura = ctx.createRadialGradient(
        centerX,
        centerY,
        coreRadius * 0.85,
        centerX,
        centerY,
        coreRadius * 3.2
      );
      aura.addColorStop(0, "rgba(0, 240, 255, 0.75)");
      aura.addColorStop(0.3, "rgba(0, 102, 255, 0.3)");
      aura.addColorStop(0.68, "rgba(0, 255, 136, 0.08)");
      aura.addColorStop(1, "rgba(2, 3, 8, 0)");

      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = aura;
      ctx.fill();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(-0.28);
      const diskGrad = ctx.createLinearGradient(
        -coreRadius * 2.9,
        0,
        coreRadius * 2.9,
        0
      );
      diskGrad.addColorStop(0, "rgba(0, 102, 255, 0.08)");
      diskGrad.addColorStop(0.35, "rgba(0, 240, 255, 0.55)");
      diskGrad.addColorStop(0.65, "rgba(0, 255, 136, 0.65)");
      diskGrad.addColorStop(1, "rgba(0, 102, 255, 0.08)");

      ctx.beginPath();
      ctx.ellipse(0, 0, coreRadius * 2.7, coreRadius * 0.68, 0, 0, Math.PI * 2);
      ctx.strokeStyle = diskGrad;
      ctx.lineWidth = Math.max(2, 5 * view.scale);
      ctx.stroke();
      ctx.restore();

      const stepDt = st.reducedMotion ? 0 : dt;
      const speedBoost = 1 + Math.min(4, Math.abs(st.velocity) * 0.06);
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.angularSpeed * speedBoost * stepDt * 60;
        p.radius -= p.radialSpeed * speedBoost * stepDt;

        if (p.radius < coreRadius * 0.92 || p.radius > maxScreenRadius * 1.2) {
          p.radius = Math.max(
            coreRadius * 1.15,
            maxScreenRadius * (0.55 + Math.random() * 0.45)
          );
          p.angle = Math.random() * Math.PI * 2;
        }

        const px = centerX + Math.cos(p.angle) * p.radius;
        const py = centerY + Math.sin(p.angle) * p.radius * 0.78;
        const alpha = Math.min(
          0.95,
          Math.max(0, (p.radius - coreRadius * 0.9) / 150)
        );

        ctx.beginPath();
        ctx.arc(px, py, p.size * view.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#000000";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#00f0ff";
      ctx.stroke();

      updateAsteroidsAndTethers(ctx, timeMs * 0.001, nodeAlpha);
    };

    const renderRadar = () => {
      const radarCanvas = radarCanvasRef.current;
      if (!radarCanvas) return;
      const radarCtx = radarCanvas.getContext("2d");
      if (!radarCtx) return;

      const st = engineRef.current;
      const w = radarCanvas.width;
      const h = radarCanvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const maxR = w * 0.43;

      radarCtx.clearRect(0, 0, w, h);
      radarCtx.fillStyle = "rgba(4, 9, 22, 0.92)";
      radarCtx.beginPath();
      radarCtx.arc(cx, cy, maxR, 0, Math.PI * 2);
      radarCtx.fill();

      radarCtx.strokeStyle = "rgba(0, 240, 255, 0.25)";
      radarCtx.lineWidth = 1;
      radarCtx.stroke();

      radarCtx.beginPath();
      radarCtx.arc(cx, cy, maxR * 0.5, 0, Math.PI * 2);
      radarCtx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      radarCtx.stroke();

      radarCtx.fillStyle = "#00f0ff";
      radarCtx.beginPath();
      radarCtx.arc(cx, cy, 3, 0, Math.PI * 2);
      radarCtx.fill();

      const blips = radarBlipsRef.current;
      blips.length = 0;

      for (let i = 0; i < STAGES.length; i++) {
        const stage = STAGES[i];
        const bx = cx + (stage.finalX / 380) * (maxR * 0.78);
        const by = cy + (stage.finalY / 220) * (maxR * 0.78);
        blips.push({ index: i, x: bx, y: by });

        const isSelected = st.selectedIndex === i;
        const isReached = st.currentZ >= stage.triggerZ;
        radarCtx.fillStyle = isSelected
          ? "#00ff88"
          : isReached
          ? "#00f0ff"
          : "rgba(158, 176, 208, 0.65)";
        radarCtx.beginPath();
        radarCtx.arc(bx, by, isSelected ? 5 : 3.8, 0, Math.PI * 2);
        radarCtx.fill();
      }
    };

    const tick = (now: number) => {
      animationFrameId = requestAnimationFrame(tick);
      const st = engineRef.current;

      if (st.paused) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const alpha = st.reducedMotion ? 1 : 1 - Math.exp(-CONFIG.lerpRate * dt);
      const nodeAlpha = st.reducedMotion
        ? 1
        : 1 - Math.exp(-CONFIG.nodeLerpRate * dt);
      const prevZ = st.currentZ;

      st.currentZ += (st.targetZ - st.currentZ) * alpha;
      st.velocity = (st.currentZ - prevZ) / Math.max(0.001, dt);

      st.mouseX += (st.targetMouseX - st.mouseX) * alpha;
      st.mouseY += (st.targetMouseY - st.mouseY) * alpha;

      const tiltMultiplier = st.selectedIndex !== -1 ? 1.5 : 7.5;
      if (worldRef.current) {
        worldRef.current.style.transform = `rotateY(${(
          st.mouseX * tiltMultiplier
        ).toFixed(2)}deg) rotateX(${(-st.mouseY * tiltMultiplier).toFixed(
          2
        )}deg)`;
      }

      for (let i = 0; i < STAGES.length; i++) {
        const el = nodeRefs.current[i];
        const phys = nodesPhysicsRef.current[i];
        const stage = STAGES[i];
        if (!el || !phys) continue;

        const effectiveZ =
          st.hoveredIndex === i && st.selectedIndex === -1
            ? Math.max(st.currentZ, stage.triggerZ + 120)
            : st.currentZ;

        const target = getTargetNodeState(
          stage,
          i,
          effectiveZ,
          viewRef.current.scale
        );

        if (!phys.initialized) {
          Object.assign(phys, target, { initialized: true });
        } else {
          phys.x += (target.x - phys.x) * nodeAlpha;
          phys.y += (target.y - phys.y) * nodeAlpha;
          phys.z += (target.z - phys.z) * nodeAlpha;
          phys.scale += (target.scale - phys.scale) * nodeAlpha;
          phys.rotZ += (target.rotZ - phys.rotZ) * nodeAlpha;
          phys.opacity += (target.opacity - phys.opacity) * nodeAlpha;
          phys.blur += (target.blur - phys.blur) * nodeAlpha;
        }

        el.style.opacity = phys.opacity.toFixed(3);
        el.style.pointerEvents = target.interactive ? "auto" : "none";
        el.style.filter =
          st.hoveredIndex === i || st.selectedIndex === i
            ? "blur(0px)"
            : `blur(${phys.blur.toFixed(1)}px)`;
        el.style.transform = `translate3d(calc(-50% + ${phys.x.toFixed(
          1
        )}px), calc(-50% + ${phys.y.toFixed(1)}px), ${phys.z.toFixed(
          1
        )}px) scale(${phys.scale.toFixed(3)}) rotateZ(${phys.rotZ.toFixed(
          1
        )}deg)`;
      }

      const showContact =
        st.currentZ >= CONFIG.contactRevealZ && st.selectedIndex === -1;
      if (showContact !== prevContactVisible) {
        prevContactVisible = showContact;
        setContactVisible(showContact);
        syncBadge();
      }

      const ratio = (st.currentZ / CONFIG.maxDepth) * 100;
      if (depthFillRef.current) {
        depthFillRef.current.style.width = `${ratio.toFixed(1)}%`;
      }
      if (depthValRef.current) {
        depthValRef.current.textContent = `${(st.currentZ / 100).toFixed(2)} AU`;
      }

      renderCosmos(now, dt, nodeAlpha);
      renderRadar();
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [syncBadge]);

  const handleRadarClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const radarCanvas = radarCanvasRef.current;
    if (!radarCanvas) return;

    const rect = radarCanvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * radarCanvas.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * radarCanvas.height;

    const blips = radarBlipsRef.current;
    let best = blips[0];
    let bestDist = Infinity;

    for (let i = 0; i < blips.length; i++) {
      const b = blips[i];
      const d = Math.hypot(clickX - b.x, clickY - b.y);
      if (d < bestDist) {
        bestDist = d;
        best = b;
      }
    }

    if (best) {
      const stage = STAGES[best.index];
      engineRef.current.targetZ = clampDepth(stage.triggerZ + 190);
      openModule(best.index);
    }
  };

  const handleBackOrbit = () => {
    engineRef.current.targetZ = STAGES[STAGES.length - 1].triggerZ + 190;
    syncBadge();
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = contactName.trim();
    const email = contactEmail.trim();
    const message = contactMessage.trim();

    if (!name || !email || !message) return;

    if (!CONTACT_ENDPOINT) {
      setFormStatus({
        type: "error",
        text: "Aucun endpoint d'envoi n'est configuré (CONTACT_ENDPOINT vide). Aucun message n'a été envoyé.",
      });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: "idle", text: "Transmission en cours..." });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error(`Erreur ${response.status}`);
      setFormStatus({ type: "success", text: "Signal transmis avec succès." });
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erreur inconnue";
      setFormStatus({
        type: "error",
        text: `Échec de l'envoi (${errorMessage}).`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeStage = selectedIndex !== -1 ? STAGES[selectedIndex] : null;

  return (
    <>
      <canvas id="cosmos" ref={cosmosCanvasRef} />

      <div id="viewport">
        <div id="world" ref={worldRef}>
          {STAGES.map((stage, index) => {
            const isFocused = hoveredIndex === index;
            const isSelected = selectedIndex === index;

            const handleSelect = (e: React.MouseEvent | React.KeyboardEvent) => {
              e.preventDefault();
              e.stopPropagation();
              if (engineRef.current.selectedIndex === index) {
                closeModule();
              } else {
                openModule(index);
              }
            };

            return (
              <article
                key={stage.tag}
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
                className={`node${isFocused ? " is-focused" : ""}${
                  isSelected ? " is-selected" : ""
                }`}
                role="button"
                tabIndex={0}
                onPointerEnter={() => {
                  engineRef.current.hoveredIndex = index;
                  setHoveredIndex(index);
                }}
                onPointerLeave={() => {
                  if (engineRef.current.hoveredIndex === index) {
                    engineRef.current.hoveredIndex = -1;
                  }
                  setHoveredIndex((prev) => (prev === index ? -1 : prev));
                }}
                onClick={handleSelect}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleSelect(e);
                  }
                }}
              >
                <div className="node-meta">
                  <span className="node-tag">{stage.tag}</span>
                  <span className="node-z">
                    {(stage.triggerZ / 100).toFixed(1)} AU
                  </span>
                </div>
                <h2>{stage.title}</h2>
                <p>{stage.desc}</p>
                <span className="node-cta">Explorer en orbite →</span>
              </article>
            );
          })}
        </div>
      </div>

      {/* EXPLORATION LIBRE SANS BORDURE + TRAITS SVG VERS CAILLOUX */}
      <div
        id="space-stage"
        className={activeStage ? "is-open" : ""}
        aria-live="polite"
      >
        <svg id="tether-lines">
          <defs>
            <linearGradient id="tether-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00ff88" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0066ff" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <g id="tether-group">
            {activeStage?.module.items.map((_, idx) => (
              <React.Fragment key={idx}>
                <path
                  ref={(el) => {
                    tetherPathRefs.current[idx] = el;
                  }}
                  className="tether-path"
                />
                <circle
                  ref={(el) => {
                    tetherDotRefs.current[idx] = el;
                  }}
                  className="tether-node-dot"
                  r="3"
                />
              </React.Fragment>
            ))}
          </g>
        </svg>

        {activeStage && (
          <div id="free-content">
            <div className="free-header">
              <span id="free-kicker" className="free-kicker">
                {`${activeStage.tag} — Exploration Libre`}
              </span>
              <h3 id="free-title">{activeStage.title}</h3>
              <p id="free-lead">{activeStage.module.lead}</p>
            </div>

            <div id="free-items">
              {activeStage.module.items.map((item, idx) => (
                <div
                  key={item.title}
                  ref={(el) => {
                    freeItemRefs.current[idx] = el;
                  }}
                  className="free-element"
                  data-item-idx={idx}
                >
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            <div id="free-tags" className="free-tags">
              {activeStage.module.tags.map((tag) => (
                <span key={tag} className="free-tag-item">
                  {tag}
                </span>
              ))}
            </div>

            <p className="free-hint">
              Cliquez n'importe où dans l'espace ou appuyez sur Échap pour libérer
              l'orbite
            </p>
          </div>
        )}
      </div>

      {/* SECTION CONTACT AU FOND DU TROU NOIR */}
      <section
        id="contact-overlay"
        className={contactVisible ? "is-visible" : ""}
        aria-label="Section Contact"
      >
        <div className="contact-card">
          <div className="contact-kicker">
            Singularité Franchie — Horizon Final
          </div>
          <h2>Initier une Connexion</h2>
          <p>
            Kamga Wabo Pascal (<strong>Hactur</strong>) — Douala, Cameroun ·{" "}
            <a
              href="https://hactur.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--cyan)" }}
            >
              hactur.vercel.app
            </a>
          </p>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="contact-row">
              <input
                type="text"
                name="name"
                placeholder="Votre nom / Organisation"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Adresse e-mail"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
              />
            </div>
            <textarea
              name="message"
              rows={3}
              placeholder="Décrivez votre projet (Application web, identité de marque, passerelle de paiement...)"
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              required
            />
            <div
              className={`form-status${
                formStatus.type !== "idle" ? ` ${formStatus.type}` : ""
              }`}
              role="status"
            >
              {formStatus.text}
            </div>
            <div className="contact-actions">
              <button
                type="button"
                className="btn-ghost"
                onClick={handleBackOrbit}
              >
                ↑ Remonter l'orbite
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                Envoyer le signal
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* RADAR DES CARTES */}
      <aside id="radar-panel" aria-label="Radar des cartes">
        <canvas
          id="radar-canvas"
          ref={radarCanvasRef}
          width={118}
          height={118}
          onClick={handleRadarClick}
        />
        <span id="radar-target-label" className="radar-label">
          {activeStage
            ? `${activeStage.tag} · ${activeStage.title}`
            : "Radar · Cartes"}
        </span>
      </aside>

      {/* HUD */}
      <div id="hud">
        <span className="hud-keys">
          Scroll / ↑↓ / Clic Carte / Clic Vide = Retour
        </span>
        <span className={`hud-badge${badgeInfo.locked ? " locked" : ""}`}>
          {badgeInfo.text}
        </span>
        <div id="depth-bar">
          <div id="depth-fill" ref={depthFillRef} />
        </div>
        <span id="depth-val" ref={depthValRef}>
          0.00 AU
        </span>
      </div>
    </>
  );
};

export default Folio;