import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMood, useInputText } from "@/stores";
import { MOOD_THEMES } from "@/constants/moods";

function isArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

export const HeroText = memo(function HeroText() {
  const mood = useMood();
  const inputText = useInputText();
  const theme = MOOD_THEMES[mood];
  const arabic = isArabic(inputText);

  const title = arabic ? theme.heroTitleAr : theme.heroTitle;
  const subtitle = arabic
    ? "مشاعرك بتشكّل هذا العالم"
    : "Your emotions shape this world";

  return (
    <div
      className="text-center pointer-events-none select-none"
      aria-live="polite"
      aria-atomic="true"
      dir={arabic ? "rtl" : "ltr"}
    >
      <AnimatePresence mode="wait">
        <motion.h1
          key={mood + "-" + String(arabic)}
          className="font-extrabold leading-[1.15]"
          style={{
            fontSize: "clamp(26px, 4vw, 50px)",
            background:
              "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.45) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontFamily: arabic
              ? "'Tajawal', 'Cairo', sans-serif"
              : "var(--font-display)",
            letterSpacing: arabic ? "0.01em" : "-0.03em",
            fontWeight: arabic ? 700 : 800,
          }}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.p
          key={"sub-" + String(arabic)}
          className="opacity-35 mt-[10px]"
          style={{
            fontSize: "13px",
            fontFamily: arabic ? "'Tajawal', sans-serif" : "var(--font-mono)",
            letterSpacing: arabic ? "0.05em" : "0.15em",
            fontWeight: arabic ? 300 : 400,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.38, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {subtitle}
        </motion.p>
      </AnimatePresence>
    </div>
  );
});
