import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

interface FloatingHeart {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  emoji: string;
}

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  tx: string;
  ty: string;
  rot: string;
  color: string;
  size: number;
}

const HEART_EMOJIS = ["💕", "💗", "💖", "💝", "🌸", "🌹", "✨", "💓"];
const CONFETTI_COLORS = [
  "oklch(75% 0.22 10)",
  "oklch(70% 0.20 350)",
  "oklch(80% 0.18 330)",
  "oklch(85% 0.15 60)",
  "oklch(90% 0.10 90)",
  "oklch(75% 0.25 0)",
];

function createHearts(): FloatingHeart[] {
  return Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 20 + 12,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 12,
    swayDuration: Math.random() * 4 + 3,
    emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
  }));
}

export default function App() {
  const [hearts] = useState<FloatingHeart[]>(createHearts);
  const [forgiven, setForgiven] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const confettiRef = useRef(0);

  const handleForgive = useCallback(() => {
    const pieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 60 + Math.random() * 0.5;
      const dist = 150 + Math.random() * 250;
      return {
        id: confettiRef.current++,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        tx: `${Math.cos(angle) * dist}px`,
        ty: `${Math.sin(angle) * dist - 100}px`,
        rot: `${Math.random() * 720 - 360}deg`,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        size: Math.random() * 10 + 6,
      };
    });
    setConfetti(pieces);
    setTimeout(() => {
      setForgiven(true);
      setConfetti([]);
    }, 1200);
  }, []);

  useEffect(() => {
    document.title = "My Heartfelt Apology 💕";
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background flex flex-col">
      {/* Deep romantic background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 20%, oklch(28% 0.12 350 / 0.5) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 80%, oklch(25% 0.10 10 / 0.4) 0%, transparent 55%), radial-gradient(ellipse 100% 80% at 50% 50%, oklch(12% 0.04 0) 0%, oklch(8% 0.02 0) 100%)",
        }}
      />

      {/* Floating hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="heart-float"
          style={{
            left: h.left,
            bottom: "-60px",
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s, ${h.swayDuration}s`,
            animationDelay: `${h.delay}s, ${h.delay * 0.5}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}

      {/* Confetti burst */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={
            {
              left: piece.x,
              top: piece.y,
              width: piece.size,
              height: piece.size,
              background: piece.color,
              "--tx": piece.tx,
              "--ty": piece.ty,
              "--rot": piece.rot,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Main content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div
          data-ocid="apology.card"
          className="glass-card card-entrance rounded-3xl w-full max-w-lg overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!forgiven ? (
              <motion.div
                key="apology"
                initial={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                  transition: { duration: 0.4 },
                }}
              >
                {/* Romantic image */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: "260px" }}
                >
                  <img
                    src="/assets/generated/romantic-hands.dim_600x400.jpg"
                    alt="Two hands lovingly held together"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "center 40%" }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to bottom, oklch(8% 0.02 0 / 0) 0%, oklch(8% 0.02 0 / 0.05) 60%, oklch(22% 0.06 350 / 0.95) 100%)",
                    }}
                  />
                  <div className="absolute top-4 right-4 text-2xl opacity-80">
                    💕
                  </div>
                  <div className="absolute top-4 left-4 text-xl opacity-70">
                    🌹
                  </div>
                </div>

                {/* Card content */}
                <div className="px-8 pb-10 pt-6 text-center">
                  <h1
                    className="gradient-text mb-3 leading-tight"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
                      fontWeight: 600,
                      fontStyle: "italic",
                      letterSpacing: "0.01em",
                    }}
                  >
                    I'm So Sorry, My Love
                  </h1>

                  <div className="text-3xl mb-6 heart-beat">💕</div>

                  <div
                    className="space-y-4 mb-8 text-center"
                    style={{ color: "oklch(88% 0.04 350)" }}
                  >
                    <p
                      className="fade-slide-in leading-relaxed"
                      style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "1.1rem",
                        fontWeight: 400,
                        animationDelay: "0.3s",
                      }}
                    >
                      I'm really sorry nanna inka eppudu kopam tepinchanuu sorry
                      😞
                    </p>
                  </div>

                  <button
                    type="button"
                    data-ocid="apology.primary_button"
                    onClick={handleForgive}
                    className="btn-forgive w-full rounded-2xl py-4 px-8 font-semibold text-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(60% 0.26 10), oklch(55% 0.24 350))",
                      color: "oklch(98% 0.005 350)",
                      border: "1px solid oklch(70% 0.20 10 / 0.4)",
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      letterSpacing: "0.02em",
                    }}
                  >
                    I Forgive You 💖
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="forgiven"
                data-ocid="apology.success_state"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className="success-glow px-8 py-14 text-center"
              >
                <motion.div
                  className="text-7xl mb-6"
                  animate={{ scale: [1, 1.2, 1, 1.15, 1] }}
                  transition={{
                    repeat: Number.POSITIVE_INFINITY,
                    duration: 1.8,
                    ease: "easeInOut",
                  }}
                >
                  💍
                </motion.div>

                <h2
                  className="gradient-text mb-5 leading-tight"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "clamp(1.6rem, 5vw, 2.4rem)",
                    fontWeight: 600,
                    fontStyle: "italic",
                  }}
                >
                  Thank You, My Love!
                </h2>

                <p
                  className="mb-4 leading-relaxed"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "1.05rem",
                    fontWeight: 300,
                    color: "oklch(90% 0.04 350)",
                  }}
                >
                  You make my entire world complete. 💕
                  <br />
                  My heart is yours — forever and always.
                </p>

                <div className="flex justify-center gap-3 text-3xl mt-6">
                  {["💕", "🌹", "💍", "🌸", "💖"].map((e, i) => (
                    <motion.span
                      key={e}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
