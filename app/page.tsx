"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Mail, Instagram, Music2 } from "lucide-react";

/**
 * Jeremy Yang – Infinite Scroll Portfolio (Starter)
 * Quick start in StackBlitz: just run it.
 */

const demoVideos = [
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/beer.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/river.mp4",
];

const baseProjects = [
  { id: "p1", title: "Electric Bloom", client: "Nike / SNKRS", role: "Commercial Composition", media: { type: "video", src: demoVideos[0], poster: "" }, palette: "from-slate-800 to-zinc-900" },
  { id: "p2", title: "Signal City", client: "Uber", role: "Sound Design", media: { type: "video", src: demoVideos[1], poster: "" }, palette: "from-neutral-800 to-neutral-950" },
  { id: "p3", title: "Metronome Skies", client: "Adidas Originals", role: "Score & Mix", media: { type: "video", src: demoVideos[2], poster: "" }, palette: "from-stone-800 to-zinc-950" },
  { id: "p4", title: "Chromatic Echoes", client: "Google Arts", role: "Interactive Sound", media: { type: "video", src: demoVideos[0], poster: "" }, palette: "from-gray-800 to-gray-950" },
  { id: "p5", title: "Drift", client: "Porsche", role: "Cinematic Score", media: { type: "video", src: demoVideos[1], poster: "" }, palette: "from-zinc-800 to-black" },
];

const shuffle = (arr: any[]) => arr.map(v => [Math.random(), v] as const).sort((a,b)=>a[0]-b[0]).map(([_,v])=>v);

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-white selection:text-black">
      <NoiseBg />
      <TopBar />
      <ScrollProgress />
      <Hero />
      <Statement />
      <InfiniteProjects />
      <Statement compact />
      <Footer />
    </div>
  );
}

function TopBar() {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center gap-3">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <Music2 className="size-5" />
          <span>Jeremy Yang</span>
          <span className="text-zinc-400">/ Composer & Sound Designer</span>
        </div>
        <div className="ml-auto flex items-center gap-5 text-sm">
          <a href="#work" className="hover:text-white text-zinc-300">Work</a>
          <a href="#about" className="hover:text-white text-zinc-300">About</a>
          <a href="#contact" className="hover:text-white text-zinc-300">Contact</a>
        </div>
      </div>
      <SoundBar />
    </div>
  );
}

function SoundBar() {
  const bars = new Array(24).fill(0);
  return (
    <div className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex items-center gap-4">
        <div className="flex-1 flex items-center gap-1">
          {bars.map((_, i) => (
            <motion.span
              key={i}
              className="w-[3px] bg-white/70 rounded"
              animate={{ height: [6, 16 + (i % 5) * 8, 8, 24, 10] }}
              transition={{ repeat: Infinity, duration: 1.6 + (i % 7) * 0.07, ease: "easeInOut" }}
              style={{ display: "inline-block" }}
            />
          ))}
        </div>
        <span className="text-xs text-zinc-400 hidden sm:block">
          Sound moves people. Design it with intention.
        </span>
        <TransportButton />
      </div>
    </div>
  );
}

function TransportButton() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.play().catch(()=>{});
    else audioRef.current.pause();
  }, [playing]);

  return (
    <div className="flex items-center gap-2">
      <audio ref={audioRef} src="/demo/loop.wav" loop muted={muted} preload="none" />
      <button onClick={() => setPlaying(p => !p)} className="px-2 py-1 rounded-lg border border-white/15 hover:border-white/30">
        {playing ? <Pause className="size-4"/> : <Play className="size-4"/>}
      </button>
      <button onClick={() => setMuted(m => !m)} className="px-2 py-1 rounded-lg border border-white/15 hover:border-white/30">
        {muted ? <VolumeX className="size-4"/> : <Volume2 className="size-4"/>}
      </button>
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 h-[2px] origin-left bg-white/70 z-[60]"/>;
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.4]);

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <motion.div style={{ y, opacity }} className="mx-auto max-w-6xl px-4 sm:px-6 pt-24 pb-28">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold leading-[0.95] tracking-tight">
          Music that makes <span className="italic">moving images</span> move people.
        </h1>
        <p className="mt-6 max-w-2xl text-zinc-300">
          Commercial composition and sound design across fashion, tech, sport, and culture. Designed with narrative, rhythm, and emotional clarity.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
          <span className="px-3 py-1 rounded-full border border-white/15">Composition</span>
          <span className="px-3 py-1 rounded-full border border-white/15">Sound Design</span>
          <span className="px-3 py-1 rounded-full border border-white/15">Mix</span>
          <span className="px-3 py-1 rounded-full border border-white/15">Spatial</span>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -inset-x-10 -top-20 h-72 bg-gradient-to-b from-white/10 to-transparent blur-3xl"/>
    </section>
  );
}

function Statement({ compact = false }: { compact?: boolean }) {
  return (
    <section className="relative" id={compact ? undefined : "about"}>
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${compact ? "py-16" : "py-24"}`}>
        <p className="text-lg sm:text-xl md:text-2xl leading-snug text-zinc-200 max-w-4xl">
          Sound is design. It sets pace, frames emotion, and earns attention in a scroll-native world. I build music systems that carry a story through motion and silence.
        </p>
      </div>
    </section>
  );
}

function InfiniteProjects() {
  const [feed, setFeed] = useState(() => shuffle(baseProjects));
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setFeed((prev) => [...prev, ...shuffle(baseProjects).map(p => ({ ...p, id: p.id + "-" + crypto.randomUUID().slice(0,4) }))]);
        }
      });
    }, { rootMargin: "800px" });

    if (loaderRef.current) io.observe(loaderRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="work" className="">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-6">
          {feed.map((p, idx) => (
            <ProjectCard key={p.id + idx} project={p} index={idx} />
          ))}
        </div>
        <div ref={loaderRef} className="h-24"/>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref as any, offset: ["start 80%", "end 20%"] });
  const lift = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const glow = useTransform(scrollYProgress, [0, 1], [0.1, 0.25]);

  return (
    <motion.article
      ref={ref}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b p-0"
      style={{ backgroundImage: undefined }}
    >
      <div className={`absolute inset-0 bg-gradient-to-b ${project.palette} opacity-20 pointer-events-none`} />

      <motion.div style={{ y: lift }} className="p-5 sm:p-6">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10">
          <MediaThumb media={project.media} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight leading-tight">{project.title}</h3>
            <p className="text-sm text-zinc-400">{project.client} • {project.role}</p>
          </div>
          <a href="#" className="text-sm underline underline-offset-4 decoration-white/30 hover:decoration-white">Case</a>
        </div>
      </motion.div>

      <motion.div style={{ opacity: glow }} className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_rgba(255,255,255,0.08)]" />
    </motion.article>
  );
}

function MediaThumb({ media }: { media: any }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => setInView(e.isIntersecting));
    }, { threshold: 0.5 });
    if (containerRef.current) io.observe(containerRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (inView) { el.play().catch(()=>{}); }
    else { el.pause(); }
  }, [inView]);

  if (media.type === "video") {
    return (
      <div ref={containerRef} className="relative h-full w-full">
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          className="h-full w-full object-cover"
          playsInline
          muted
          loop
          preload="none"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent"/>
      </div>
    );
  }
  return <div ref={containerRef} className="relative h-full w-full bg-zinc-900" />;
}

function Footer() {
  return (
    <footer id="contact" className="mt-20 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-2xl font-semibold">Let’s make something that sounds like you.</h4>
            <p className="mt-3 text-zinc-400 max-w-md">Drop a brief, link a cut, or ask me to explore. I’ll respond within a day with thoughts and a path forward.</p>
          </div>
          <div className="flex flex-col gap-3 text-zinc-200">
            <a className="inline-flex items-center gap-2 hover:underline underline-offset-4" href="mailto:hello@jeremy-yang.com"><Mail className="size-4"/> hello@jeremy-yang.com</a>
            <a className="inline-flex items-center gap-2 hover:underline underline-offset-4" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram className="size-4"/> @jeremyyang</a>
            <span className="text-zinc-500 text-sm">© {new Date().getFullYear()} Jeremy Yang</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function NoiseBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 opacity-[0.025] [background-image:radial-gradient(transparent_1px,black_1px)] [background-size:3px_3px]" />
  );
}
