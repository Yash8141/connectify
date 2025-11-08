import { useEffect, useState, useRef } from "react";
// Optimize Framer Motion imports - only import what we need
import { motion } from "framer-motion";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

interface WelcomePanelProps {
  isLogin: boolean;
  isAnimating: boolean;
}

const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const x = useMotionValue(Math.random() * 100);
  const y = useMotionValue(Math.random() * 100);
  const scale = useSpring(useMotionValue(0), { stiffness: 50, damping: 20 });

  useEffect(() => {
    // Use longer intervals to reduce CPU usage
    const interval = setInterval(() => {
      x.set(Math.random() * 100);
      y.set(Math.random() * 100);
    }, 5000 + delay * 1000); // Increased from 3000 to 5000

    const timer = setTimeout(() => {
      scale.set(1);
    }, delay * 100);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [x, y, scale, delay]);

  const colors = [
    "rgba(99, 102, 241, 0.4)", // indigo
    "rgba(139, 92, 246, 0.4)", // purple
    "rgba(236, 72, 153, 0.4)", // pink
    "rgba(59, 130, 246, 0.4)", // blue
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];

  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full blur-sm"
      style={{
        x: useTransform(x, (v) => `${v}%`),
        y: useTransform(y, (v) => `${v}%`),
        scale,
        backgroundColor: color,
      }}
      animate={{
        opacity: [0.4, 0.9, 0.4],
        scale: [1, 1.5, 1],
      }}
      transition={{
        duration: 3 + delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

const AnimatedIcon = ({
  children,
  delay = 0,
  iconType,
}: {
  children: React.ReactNode;
  delay?: number;
  iconType: "secure" | "fast" | "reliable";
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const rotateY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const smoothRotateY = useSpring(rotateY, { stiffness: 150, damping: 15 });
  const smoothRotateX = useSpring(rotateX, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!e.currentTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateY.set((x - centerX) / 8);
    rotateX.set((centerY - y) / 8);
  };

  const handleMouseLeave = () => {
    rotateY.set(0);
    rotateX.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        delay: delay,
        duration: 0.6,
        type: "spring",
        stiffness: 200,
        damping: 20,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-white/70 backdrop-blur-md border-2 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
      style={{
        rotateY: smoothRotateY,
        rotateX: smoothRotateX,
        transformStyle: "preserve-3d",
        perspective: "1000px",
        borderColor:
          iconType === "secure"
            ? "rgba(99, 102, 241, 0.3)"
            : iconType === "fast"
            ? "rgba(139, 92, 246, 0.3)"
            : "rgba(236, 72, 153, 0.3)",
      }}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${
            iconType === "secure"
              ? "rgba(99, 102, 241, 0.25)"
              : iconType === "fast"
              ? "rgba(139, 92, 246, 0.25)"
              : "rgba(236, 72, 153, 0.25)"
          }, transparent)`,
        }}
        animate={{
          scale: isHovered ? [1, 1.2, 1] : 1,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="w-16 h-16 rounded-full flex items-center justify-center relative z-10"
        style={{
          background: `linear-gradient(135deg, ${
            iconType === "secure"
              ? "rgba(99, 102, 241, 0.2)"
              : iconType === "fast"
              ? "rgba(139, 92, 246, 0.2)"
              : "rgba(236, 72, 153, 0.2)"
          }, ${
            iconType === "secure"
              ? "rgba(99, 102, 241, 0.1)"
              : iconType === "fast"
              ? "rgba(139, 92, 246, 0.1)"
              : "rgba(236, 72, 153, 0.1)"
          })`,
        }}
        animate={{
          rotate: isHovered ? 360 : 0,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{
          rotate: { duration: 1, ease: "easeInOut" },
          scale: { duration: 0.3 },
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            color:
              iconType === "secure"
                ? "rgb(99, 102, 241)"
                : iconType === "fast"
                ? "rgb(139, 92, 246)"
                : "rgb(236, 72, 153)",
          }}
        >
          {children}
        </motion.div>
      </motion.div>
      <motion.span
        className="text-sm font-semibold relative z-10"
        style={{
          color:
            iconType === "secure"
              ? "rgb(99, 102, 241)"
              : iconType === "fast"
              ? "rgb(139, 92, 246)"
              : "rgb(236, 72, 153)",
        }}
        animate={{
          y: isHovered ? -2 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        {iconType === "secure"
          ? "Secure"
          : iconType === "fast"
          ? "Fast"
          : "Reliable"}
      </motion.span>
    </motion.div>
  );
};

export function WelcomePanel({ isLogin, isAnimating }: WelcomePanelProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Use requestAnimationFrame for smooth performance
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      if (!e.currentTarget) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({ x, y });
    });
  };

  const titleText = isLogin ? "Welcome Back!" : "Join Us Today!";
  const descriptionText = isLogin
    ? "We're excited to have you back. Continue your journey with us."
    : "Start your journey with us and discover amazing features.";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.05,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    }),
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      style={{ willChange: "transform" }} // Performance hint for animations
    >
      {/* Animated background particles - Reduced for performance */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.2} />
        ))}
      </div>

      {/* Multiple gradient orbs that follow mouse - Enhanced effect */}
      <motion.div
        className="absolute rounded-full blur-3xl pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.6), rgba(99, 102, 241, 0.4), rgba(236, 72, 153, 0.3), transparent)",
          x: mousePosition.x - 150,
          y: mousePosition.y - 150,
          opacity: isHovered ? 0.6 : 0.3,
          willChange: "transform, opacity",
        }}
        animate={{
          scale: isHovered ? [1, 1.3, 1] : [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          opacity: { duration: 0.3 },
        }}
      />

      {/* Secondary smaller orb for depth */}
      <motion.div
        className="absolute rounded-full blur-2xl pointer-events-none"
        style={{
          width: 150,
          height: 150,
          background:
            "radial-gradient(circle, rgba(236, 72, 153, 0.5), rgba(139, 92, 246, 0.3), transparent)",
          x: mousePosition.x - 75,
          y: mousePosition.y - 75,
          opacity: isHovered ? 0.5 : 0.2,
          willChange: "transform, opacity",
        }}
        animate={{
          scale: isHovered ? [1, 1.4, 1] : [1, 1.3, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
          opacity: { duration: 0.3 },
        }}
      />

      {/* Main content */}
      <motion.div
        key={isLogin ? "welcome-back" : "join-us"}
        className="w-full max-w-lg space-y-8 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isAnimating ? "hidden" : "visible"}
      >
        {/* Animated title with letter-by-letter effect */}
        <motion.div
          className="space-y-4"
          variants={itemVariants}
          role="region"
          aria-labelledby="welcome-title"
        >
          <h1
            id="welcome-title"
            className="text-5xl md:text-6xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            {titleText.split("").map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
                style={{
                  display: "inline-block",
                  transformOrigin: "center bottom",
                }}
                aria-hidden="true"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
            <span className="sr-only">{titleText}</span>
          </h1>

          <motion.p
            className="text-xl text-indigo-700/80"
            variants={itemVariants}
            initial="hidden"
            animate={isAnimating ? "hidden" : "visible"}
          >
            {descriptionText}
          </motion.p>
        </motion.div>

        {/* Animated feature cards */}
        <motion.div
          className="flex flex-col gap-4 pt-8"
          variants={itemVariants}
          role="list"
          aria-label="Key features"
        >
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <AnimatedIcon delay={0.3} iconType="secure">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </AnimatedIcon>

            <AnimatedIcon delay={0.5} iconType="fast">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </AnimatedIcon>

            <AnimatedIcon delay={0.7} iconType="reliable">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </AnimatedIcon>
          </div>
        </motion.div>

        {/* Floating decorative elements */}
        <motion.div
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.3), transparent)",
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(236, 72, 153, 0.3), transparent)",
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </motion.div>
    </div>
  );
}
