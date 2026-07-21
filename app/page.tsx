"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useTransform as useTransformMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Terminal,
  Coffee,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  ArrowRight,
  Zap,
  Sparkles,
} from "lucide-react";

// Particle Background Component
function ParticleBackground() {
  const particlesRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const particles = particlesRef.current;
    if (!particles) return;

    const particleCount = 80;
    const particleElements: HTMLElement[] = [];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(74, 222, 128, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        transition: transform 0.3s ease-out;
      `;
      particles.appendChild(particle);
      particleElements.push(particle);
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      particleElements.forEach((particle) => {
        const rect = particle.getBoundingClientRect();
        const particleX = rect.left + rect.width / 2;
        const particleY = rect.top + rect.height / 2;

        const deltaX = mouseRef.current.x - particleX;
        const deltaY = mouseRef.current.y - particleY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distance < 150) {
          const force = (150 - distance) / 150;
          const moveX = deltaX * force * 0.5;
          const moveY = deltaY * force * 0.5;
          particle.style.transform = `translate(${moveX}px, ${moveY}px) scale(${
            1 + force
          })`;
        } else {
          particle.style.transform = "translate(0, 0) scale(1)";
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      particleElements.forEach((p) => p.remove());
    };
  }, []);

  return (
    <div
      ref={particlesRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}

// Enhanced Custom Cursor Component
function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [cursorVariant, setCursorVariant] = useState<
    "default" | "hover" | "magnetic"
  >("default");

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleHover = () => {
      setCursorVariant("hover");
    };

    const handleMagnetic = () => {
      setCursorVariant("magnetic");
    };

    const handleLeave = () => {
      setCursorVariant("default");
    };

    window.addEventListener("mousemove", moveCursor);

    const links = document.querySelectorAll("a, button, [role='button']");
    links.forEach((link) => {
      link.addEventListener("mouseenter", handleHover);
      link.addEventListener("mouseleave", handleLeave);
    });

    const magneticElements = document.querySelectorAll(".magnetic");
    magneticElements.forEach((element) => {
      element.addEventListener("mouseenter", handleMagnetic);
      element.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      links.forEach((link) => {
        link.removeEventListener("mouseenter", handleHover);
        link.removeEventListener("mouseleave", handleLeave);
      });
      magneticElements.forEach((element) => {
        element.removeEventListener("mouseenter", handleMagnetic);
        element.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-green-400 pointer-events-none z-50 mix-blend-difference"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          scale:
            cursorVariant === "hover"
              ? 1.5
              : cursorVariant === "magnetic"
              ? 2
              : 1,
          opacity: cursorVariant === "hover" ? 0.5 : 1,
        }}
        transition={{ scale: { duration: 0.2 } }}
      />
      <motion.div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1 h-1 rounded-full bg-green-400 pointer-events-none z-50"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
        }}
      />
    </>
  );
}

// Text Reveal Component
function TextReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const letters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      style={{
        overflow: "hidden",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index}>
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Tilt Card Component
function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      className={cn("transform-style-3d", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      transition={{ duration: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

// Hero Section Component
function HeroSection() {
  const [greeting, setGreeting] = useState("Hello");
  const greetings = ["Hello", "Bonjour", "Hola", "Selamat Datang"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % greetings.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentGreeting = greetings[currentIndex];
    let charIndex = 0;

    const typeWriter = () => {
      if (charIndex < currentGreeting.length) {
        setGreeting(currentGreeting.slice(0, charIndex + 1));
        charIndex++;
        timeout = setTimeout(typeWriter, 80);
      }
    };

    typeWriter();

    return () => clearTimeout(timeout);
  }, [currentIndex]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <ParticleBackground />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
        className="text-center space-y-8 relative z-10"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-slow" />
          <span className="text-sm text-green-400 font-medium">
            Available for work
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl font-bold tracking-tight"
        >
          {greeting}
          <span className="text-green-400">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-muted-foreground font-light"
        >
          I&apos;m{" "}
          <span className="text-white font-semibold">
            Muhammad Rizki Budiman
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          Front End Developer at PT Nutech Integrasi. Crafting digital
          experiences with modern web technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex gap-4 justify-center pt-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-green-400 transition-colors"
          >
            Get in touch
            <ChevronRight size={18} />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
          >
            View Projects
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Live Metrics Component (Bento Grid)
function LiveMetrics() {
  const metrics = [
    {
      icon: <Code2 size={24} />,
      label: "Lines of Code",
      value: "125K+",
      color: "text-blue-400",
      glow: "shadow-blue-500/20",
    },
    {
      icon: <Coffee size={24} />,
      label: "Coffees Consumed",
      value: "2,847",
      color: "text-amber-400",
      glow: "shadow-amber-500/20",
    },
    {
      icon: <CheckCircle2 size={24} />,
      label: "Projects Completed",
      value: "47",
      color: "text-green-400",
      glow: "shadow-green-500/20",
    },
    {
      icon: <Terminal size={24} />,
      label: "Terminal Hours",
      value: "3.2K",
      color: "text-purple-400",
      glow: "shadow-purple-500/20",
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          <TextReveal text="Live Metrics" delay={0.2} />
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <TiltCard key={metric.label}>
              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className={`bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-white/20 transition-all shadow-lg hover:${metric.glow} cursor-pointer group`}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15 + 0.3,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className={cn(
                    "mb-4 inline-block p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-all",
                    metric.color
                  )}
                >
                  {metric.icon}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.5 }}
                  className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent"
                >
                  {metric.value}
                </motion.div>
                <div className="text-sm text-muted-foreground">
                  {metric.label}
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// GitHub Contribution Graph Component
function ContributionGraph() {
  const weeks = 52;
  const days = 7;
  const githubUsername = "Iki59";

  const [contributionData, setContributionData] = useState<number[][]>([]);
  const [loading, setLoading] = useState(true);
  const [totalContributions, setTotalContributions] = useState(0);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        // Fetch GitHub events for the last year
        const response = await fetch(
          `https://api.github.com/users/${githubUsername}/events/public?per_page=100`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        const events = await response.json();

        // Calculate contributions per day for the last 52 weeks
        const data: number[][] = [];
        const today = new Date();
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() - weeks * 7);

        // Initialize contribution grid with zeros
        for (let week = 0; week < weeks; week++) {
          const weekData: number[] = [];
          for (let day = 0; day < days; day++) {
            weekData.push(0);
          }
          data.push(weekData);
        }

        // Count contributions per day
        const contributionCounts: { [key: string]: number } = {};

        events.forEach((event: any) => {
          if (event.type === "PushEvent" && event.payload?.commits) {
            const eventDate = new Date(event.created_at)
              .toISOString()
              .split("T")[0];
            contributionCounts[eventDate] =
              (contributionCounts[eventDate] || 0) +
              event.payload.commits.length;
          } else if (
            event.type === "CreateEvent" ||
            event.type === "DeleteEvent" ||
            event.type === "IssuesEvent" ||
            event.type === "PullRequestEvent"
          ) {
            const eventDate = new Date(event.created_at)
              .toISOString()
              .split("T")[0];
            contributionCounts[eventDate] =
              (contributionCounts[eventDate] || 0) + 1;
          }
        });

        // Map contribution counts to grid
        let total = 0;
        for (let week = 0; week < weeks; week++) {
          for (let day = 0; day < days; day++) {
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + week * 7 + day);
            const dateKey = currentDate.toISOString().split("T")[0];
            const count = contributionCounts[dateKey] || 0;

            // Normalize to 0-4 intensity scale
            const intensity = Math.min(Math.ceil(count / 2), 4);
            data[week][day] = intensity;

            total += count;
          }
        }

        setTotalContributions(total);
        setContributionData(data);
      } catch (error) {
        console.error("Error fetching GitHub contributions:", error);
        // Fallback to random data if API fails
        const data: number[][] = [];
        for (let week = 0; week < weeks; week++) {
          const weekData: number[] = [];
          for (let day = 0; day < days; day++) {
            weekData.push(Math.floor(Math.random() * 5));
          }
          data.push(weekData);
        }
        setTotalContributions(Math.floor(Math.random() * 500) + 100);
        setContributionData(data);
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
  }, [githubUsername]);

  const getColor = (intensity: number) => {
    if (intensity === 0) return "bg-white/5";
    if (intensity === 1) return "bg-green-900/50";
    if (intensity === 2) return "bg-green-700/50";
    if (intensity === 3) return "bg-green-500/50";
    return "bg-green-400";
  };

  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Contributions
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 rounded-full border-2 border-green-400 border-t-transparent animate-spin" />
              Loading GitHub data...
            </span>
          ) : (
            `${totalContributions.toLocaleString()} contributions in the last year`
          )}
        </p>
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-sm bg-white/5" />
            <span className="text-xs text-muted-foreground">Less</span>
          </div>
          <div className="flex gap-1">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-sm bg-green-900/50" />
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-sm bg-green-700/50" />
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-sm bg-green-500/50" />
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-sm bg-green-400" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">More</span>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto pb-4 justify-center">
          <div className="flex flex-col gap-1">
            {contributionData.length === 0 ? (
              <div className="w-3 h-3 md:w-4 md:h-4 bg-white/5 rounded-sm" />
            ) : (
              contributionData.map((weekData, weekIndex) => (
                <div key={weekIndex} className="flex gap-1">
                  {weekData.map((intensity, dayIndex) => (
                    <div
                      key={`${weekIndex}-${dayIndex}`}
                      className={cn(
                        "w-3 h-3 md:w-4 md:h-4 rounded-sm transition-all hover:scale-125",
                        getColor(intensity)
                      )}
                      title={`${
                        intensity > 0
                          ? `${intensity} contributions`
                          : "No contributions"
                      }`}
                    />
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-green-400/50 transition-all"
            >
              <Github size={20} />
              <span>View @{githubUsername} on GitHub</span>
              <ExternalLink size={16} />
            </a>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

// Journey/Experience Component
function JourneySection() {
  const experiences = [
    {
      title: "Front End Developer",
      company: "PT Nutech Integrasi",
      period: "2023 - Present",
      description:
        "Building modern web applications with React, Next.js, and TypeScript",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      icon: <Code2 size={32} />,
    },
    {
      title: "Full Stack Bootcamp",
      company: "Dumbways Indonesia",
      period: "2023 (3 months)",
      description:
        "Intensive full stack bootcamp where I started my coding journey from scratch. Learned React for frontend and Golang for backend.",
      technologies: ["React", "Golang", "REST API", "Database"],
      icon: <Terminal size={32} />,
    },
    {
      title: "Student",
      company: "UIN Alauddin Makassar",
      period: "2017 - 2022",
      description:
        "Bachelor's degree in Al Qur'an and Tafsir. Discovered passion for technology and decided to pursue a career in software development.",
      technologies: [
        "Bachelor's Degree",
        "Al Qur'an & Tafsir",
        "Critical Thinking",
        "Research Skills",
      ],
      icon: <Terminal size={32} />,
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          <TextReveal text="Journey" delay={0.2} />
        </motion.h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <TiltCard key={exp.title}>
              <motion.div
                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-gradient-to-br from-white/5 to-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-white/20 transition-all shadow-lg relative overflow-hidden group"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2 + 0.3,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="absolute -right-4 -top-4 p-6 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 text-green-400 opacity-50 group-hover:opacity-100 transition-opacity"
                >
                  {exp.icon}
                </motion.div>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 relative z-10">
                  <div>
                    <motion.h3
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.4 }}
                      className="text-xl font-semibold"
                    >
                      {exp.title}
                    </motion.h3>
                    <motion.p
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.5 }}
                      className="text-green-400"
                    >
                      {exp.company}
                    </motion.p>
                  </div>
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.6 }}
                    className="text-sm text-muted-foreground border border-white/10 px-3 py-1 rounded-full"
                  >
                    {exp.period}
                  </motion.span>
                </div>
                <motion.p
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.7 }}
                  className="text-muted-foreground mb-4"
                >
                  {exp.description}
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.8 }}
                  className="flex flex-wrap gap-2"
                >
                  {exp.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// Tech Arsenal (Infinite Marquee) Component
function TechArsenal() {
  const technologies = [
    "React",
    "Next.js",
    "Vue.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Golang",
    "PostgreSQL",
    "MongoDB",
    "GraphQL",
    "REST API",
    "Docker",
    "Git",
    "Figma",
    "AWS",
    "Vercel",
    "Framer Motion",
    "GSAP",
    "shadcn/ui",
  ];

  return (
    <section className="py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold">Tech Arsenal</h2>
      </motion.div>
      <div className="relative">
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[...technologies, ...technologies].map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="text-xl md:text-2xl font-medium text-muted-foreground hover:text-white transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// Showcase Projects Component (Bento Grid)
function ShowcaseProjects() {
  const projects = [
    {
      title: "Ceisa 4.0",
      description:
        "Website for Direktorat Jenderal Bea Cukai - Indonesian Customs Directorate General",
      tags: ["React", "JavaScript", "Customs System"],
      gradient: "from-blue-500/20 to-cyan-500/20",
      glow: "hover:shadow-blue-500/20",
      large: true,
      icon: <Zap size={24} />,
    },
    {
      title: "Pos Glid",
      description:
        "Logistics platform for PT Pos Indonesia - State-owned BUMN logistics company",
      tags: ["Next.js", "TypeScript", "Logistics"],
      gradient: "from-green-500/20 to-emerald-500/20",
      glow: "hover:shadow-green-500/20",
      large: true,
      icon: <Sparkles size={24} />,
    },
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration",
      tags: ["Next.js", "TypeScript", "Stripe"],
      gradient: "from-purple-500/20 to-pink-500/20",
      glow: "hover:shadow-purple-500/20",
      large: false,
      icon: <Code2 size={24} />,
    },
    {
      title: "Task Management App",
      description: "Real-time collaboration tool for teams",
      tags: ["React", "Socket.io", "MongoDB"],
      gradient: "from-amber-500/20 to-orange-500/20",
      glow: "hover:shadow-amber-500/20",
      large: false,
      icon: <CheckCircle2 size={24} />,
    },
  ];

  return (
    <section className="py-20 px-4 relative" id="projects">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          <TextReveal text="Featured Projects" delay={0.2} />
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <TiltCard key={project.title}>
              <motion.div
                initial={{ opacity: 0, y: 50, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.02, rotateY: 5 }}
                className={cn(
                  "group bg-gradient-to-br border border-white/10 rounded-2xl p-6 backdrop-blur-sm transition-all cursor-pointer shadow-lg overflow-hidden relative",
                  project.gradient,
                  project.glow,
                  project.large
                    ? "md:col-span-2 min-h-[280px]"
                    : "min-h-[240px]"
                )}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.15 + 0.3,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className="absolute top-4 right-4 p-3 rounded-xl bg-white/10 text-white/80 group-hover:bg-white/20 transition-all"
                >
                  {project.icon}
                </motion.div>
                <div className="flex flex-col justify-between h-full relative z-10">
                  <div>
                    <motion.h3
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.4 }}
                      className="text-2xl md:text-3xl font-semibold mb-3 group-hover:text-green-400 transition-colors"
                    >
                      {project.title}
                    </motion.h3>
                    <motion.p
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.5 }}
                      className="text-muted-foreground mb-6 text-base"
                    >
                      {project.description}
                    </motion.p>
                  </div>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.6 }}
                    className="flex flex-wrap gap-2"
                  >
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-3 py-1 text-sm bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                  animate={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// Contact/Transmission Component
function ContactSection() {
  const socialLinks = [
    {
      icon: <Github size={24} />,
      href: "https://github.com/Iki59",
      label: "GitHub",
    },
    {
      icon: <Linkedin size={24} />,
      href: "https://linkedin.com/in/muhrizkibudiman",
      label: "LinkedIn",
    },
    {
      icon: <Mail size={24} />,
      href: "mailto:muhhrizkibudiman@gmail.com",
      label: "Email",
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const mailtoLink = `mailto:muhhrizkibudiman@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="py-20 px-4 relative" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto relative z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-4 text-center"
        >
          <TextReveal text="Get in Touch" delay={0.2} />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-muted-foreground mb-12"
        >
          Have a project in mind? Let&apos;s build something amazing together.
        </motion.p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all"
            />
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all"
            />
          </motion.div>
          <motion.input
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            whileFocus={{ scale: 1.02 }}
            type="text"
            placeholder="Subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            required
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all"
          />
          <motion.textarea
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            whileFocus={{ scale: 1.02 }}
            placeholder="Message"
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            required
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all resize-none"
          />
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-green-400 transition-all group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Send Message
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </span>
            <motion.div
              className="absolute inset-0 bg-green-400"
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </form>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="flex justify-center gap-6 mt-12"
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.includes("mailto") ? undefined : "_blank"}
              rel={
                link.href.includes("mailto") ? undefined : "noopener noreferrer"
              }
              className="text-muted-foreground hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/10 hover:scale-110 transition-all"
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 1.0 + index * 0.1,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ y: -5, rotate: 5 }}
            >
              {link.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen scroll-container">
      <CustomCursor />
      <HeroSection />
      <LiveMetrics />
      <ContributionGraph />
      <JourneySection />
      <TechArsenal />
      <ShowcaseProjects />
      <ContactSection />
      <footer className="py-8 text-center text-muted-foreground border-t border-white/10">
        <p>
          © 2026 Muhammad Rizki Budiman. Crafted with Next.js & Framer Motion.
        </p>
      </footer>
    </main>
  );
}
