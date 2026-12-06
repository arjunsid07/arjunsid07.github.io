"use client";

import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { allTags, beltGroups, galaxySkills, skillDetails } from "@/data/profile";
import { galaxyState } from "@/lib/galaxyState";
import { TechIcon, techIcons } from "./icons";

/* Soft round sprite shared by stars, galaxy dust and glows */
function useSprite() {
  return useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 64;
    const ctx = cv.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.3, "rgba(255,255,255,0.7)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(cv);
  }, []);
}

/* ── Spiral galaxy dust ─────────────────────────────────────── */
function GalaxyDust({ count, radius }: { count: number; radius: number }) {
  const sprite = useSprite();
  const [positions, colors] = useMemo(() => {
    const p = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const inside = new THREE.Color("#ffb4e6");
    const mid = new THREE.Color("#8b5cf6");
    const outside = new THREE.Color("#22d3ee");
    const branches = 4;
    const spin = 1.15;
    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 1.6) * radius;
      const branch = ((i % branches) / branches) * Math.PI * 2;
      const angle = branch + r * spin;
      const rnd = () => Math.pow(Math.random(), 2.6) * (Math.random() < 0.5 ? 1 : -1) * (0.25 + r * 0.16);
      p[i * 3] = Math.cos(angle) * r + rnd();
      p[i * 3 + 1] = rnd() * 0.45;
      p[i * 3 + 2] = Math.sin(angle) * r + rnd();
      const t = r / radius;
      const col = t < 0.45 ? inside.clone().lerp(mid, t / 0.45) : mid.clone().lerp(outside, (t - 0.45) / 0.55);
      c.set([col.r, col.g, col.b], i * 3);
    }
    return [p, c];
  }, [count, radius]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} alphaMap={sprite} size={0.06} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

/* ── Distant star field ─────────────────────────────────────── */
function Stars({ count }: { count: number }) {
  const sprite = useSprite();
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 25;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
    }
    return p;
  }, [count]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.004; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} alphaMap={sprite} size={0.18} color="#cfd8ff" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ── Glowing galactic core ──────────────────────────────────── */
function Core() {
  const sprite = useSprite();
  const halo = useRef<THREE.Sprite>(null);
  useFrame(({ clock }) => {
    const s = 2.4 + Math.sin(clock.elapsedTime * 1.4) * 0.12;
    halo.current?.scale.set(s, s, 1);
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.2, 48, 48]} />
        <meshBasicMaterial color="#fff1fb" toneMapped={false} />
      </mesh>
      <sprite ref={halo}>
        <spriteMaterial map={sprite} color="#f0abfc" transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <sprite scale={[7, 7, 1]}>
        <spriteMaterial map={sprite} color="#7c3aed" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <pointLight color="#ffe4f7" intensity={45} distance={14} />
    </group>
  );
}

/* ── A skill planet (logo on a shaded, glowing globe) orbiting the core ── */
type Skill = { name: string; icon: string; color: string };

/** Paints a shaded planet with the skill's logo onto a canvas texture. */
function usePlanetTexture(skill: Skill, color: string) {
  const texture = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 256;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    const cv = texture.image as HTMLCanvasElement;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const paintBody = () => {
      ctx.clearRect(0, 0, 256, 256);
      // atmosphere glow
      const atmo = ctx.createRadialGradient(128, 128, 96, 128, 128, 128);
      atmo.addColorStop(0, `${color}66`);
      atmo.addColorStop(1, `${color}00`);
      ctx.fillStyle = atmo;
      ctx.fillRect(0, 0, 256, 256);
      // dark globe with a lit upper-left hemisphere
      ctx.beginPath();
      ctx.arc(128, 128, 104, 0, Math.PI * 2);
      ctx.fillStyle = "#0b0a14";
      ctx.fill();
      const lit = ctx.createRadialGradient(92, 84, 6, 128, 128, 108);
      lit.addColorStop(0, `${color}88`);
      lit.addColorStop(0.55, `${color}22`);
      lit.addColorStop(1, "#00000000");
      ctx.fillStyle = lit;
      ctx.fill();
      // rim light
      ctx.lineWidth = 4;
      ctx.strokeStyle = `${color}dd`;
      ctx.stroke();
    };
    paintBody();
    texture.needsUpdate = true;

    const Icon = techIcons[skill.icon];
    if (!Icon) return;
    let svg = renderToStaticMarkup(createElement(Icon, { size: 256, color }));
    if (!svg.includes("xmlns=")) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    const img = new Image();
    img.onload = () => {
      paintBody();
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;
      ctx.drawImage(img, 70, 70, 116, 116);
      ctx.restore();
      // specular highlight on top
      ctx.beginPath();
      ctx.ellipse(96, 72, 34, 16, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      ctx.fill();
      texture.needsUpdate = true;
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }, [skill.icon, color, texture]);

  return texture;
}

function SkillPlanet({ skill, radius, speed, phase, size, belt }: { skill: Skill; radius: number; speed: number; phase: number; size: number; belt?: string }) {
  const group = useRef<THREE.Group>(null);
  const planet = useRef<THREE.Sprite>(null);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  // Keep the tooltip on screen: flip left/right/below depending on where the planet is
  const [place, setPlace] = useState({ dx: 0, below: false });
  const placeFrom = (x: number, y: number) => {
    const w = window.innerWidth;
    setPlace({ dx: x > w - 300 ? -170 : x < 300 ? 170 : 0, below: y < 290 });
  };
  const angle = useRef(phase);
  const color = skill.color === "#FFFFFF" ? "#e5e7eb" : skill.color;
  const texture = usePlanetTexture(skill, color);
  const info = skillDetails[skill.name];
  const open = hovered || pinned;

  useFrame((_, dt) => {
    angle.current += dt * speed * (open ? 0 : 1);
    const a = angle.current;
    group.current?.position.set(Math.cos(a) * radius, Math.sin(a * 2 + phase) * (belt ? 0.22 : 0.12), Math.sin(a) * radius);
    if (planet.current) {
      // Belt asteroids only appear once the galaxy is full screen
      const reveal = belt ? Math.min(1, Math.max(0, (galaxyState.focus - 0.35) / 0.55)) : 1;
      const target = (open ? (belt ? 1.6 : 1.35) : 1) * size * reveal;
      const s = planet.current.scale.x + (target - planet.current.scale.x) * 0.15;
      planet.current.scale.set(s, s, 1);
    }
  });

  return (
    <group ref={group}>
      <sprite
        ref={planet}
        scale={[size, size, 1]}
        onPointerOver={(e) => { e.stopPropagation(); placeFrom(e.nativeEvent.clientX, e.nativeEvent.clientY); setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = ""; }}
        onClick={(e) => { e.stopPropagation(); placeFrom(e.nativeEvent.clientX, e.nativeEvent.clientY); setPinned((p) => !p); }}
      >
        <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
      </sprite>
      {open && belt && (
        <Html position={[0, 0, 0]} center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
          <div className="flex items-center gap-2.5 whitespace-nowrap rounded-xl border bg-[#0b0a14]/90 px-3 py-2 font-sans shadow-2xl backdrop-blur-md" style={{ borderColor: `${color}66`, boxShadow: `0 0 30px ${color}33`, transform: `translate(${place.dx * 0.6}px, ${place.below ? "calc(50% + 30px)" : "calc(-50% - 30px)"})` }}>
            <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: `${color}1f`, color }}>
              <TechIcon id={skill.icon} className="h-4 w-4" />
            </span>
            <span>
              <span className="block font-display text-sm font-bold leading-tight text-white">{skill.name}</span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color }}>{belt}</span>
            </span>
          </div>
        </Html>
      )}
      {open && info && (
        <Html position={[0, 0, 0]} center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
          <div className="w-64 rounded-2xl border bg-[#0b0a14]/90 p-4 text-left font-sans shadow-2xl backdrop-blur-md" style={{ borderColor: `${color}66`, boxShadow: `0 0 40px ${color}33`, transform: `translate(${place.dx}px, ${place.below ? "calc(50% + 48px)" : "calc(-50% - 48px)"})` }}>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: `${color}1f`, color }}>
                <TechIcon id={skill.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold leading-tight text-white">{skill.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color }}>{info.category}</p>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-white/75">{info.blurb}</p>
            <p className="mt-3 border-t border-white/10 pt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">Used at · <span className="text-white/80">{info.usedAt}</span></p>
          </div>
        </Html>
      )}
    </group>
  );
}

/* ── Faint orbit rings ──────────────────────────────────────── */
function OrbitRing({ radius }: { radius: number }) {
  const geo = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2).getPoints(160);
    return new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, 0, p.y)));
  }, [radius]);
  return (
    // eslint-disable-next-line react/no-unknown-property
    <lineLoop geometry={geo}>
      <lineBasicMaterial color="#a78bfa" transparent opacity={0.12} />
    </lineLoop>
  );
}

function Galaxy({ small }: { small: boolean }) {
  const disc = useRef<THREE.Group>(null);
  const skills = useMemo<Skill[]>(
    () => galaxySkills.map((n) => allTags.find((t) => t.name === n)).filter((t): t is Skill => Boolean(t)),
    [],
  );
  // Spread skills across a few orbits, alternating so neighbours never collide
  const orbits = [1.55, 2.2, 2.85, 3.5];
  const layout = skills.map((s, i) => {
    const ring = i % orbits.length;
    const perRing = Math.ceil(skills.length / orbits.length);
    const slot = Math.floor(i / orbits.length);
    return {
      skill: s,
      radius: orbits[ring],
      speed: 0.32 / Math.sqrt(orbits[ring]),
      phase: (slot / perRing) * Math.PI * 2 + ring * 0.9,
      size: 0.62 + (i % 3) * 0.1,
    };
  });

  // Outer asteroid belt: the rest of the toolbox
  const belt = useMemo(
    () =>
      allTags
        .filter((t) => beltGroups[t.name])
        .map((t, i, arr) => {
          const radius = i % 2 ? 4.75 : 4.3;
          return { skill: t, belt: beltGroups[t.name], radius, speed: 0.16 / Math.sqrt(radius), phase: (i / arr.length) * Math.PI * 2, size: 0.36 + (i % 3) * 0.05 };
        }),
    [],
  );

  useFrame((_, dt) => { if (disc.current) disc.current.rotation.y += dt * 0.035; });

  return (
    <group rotation={[0.42, 0, -0.18]}>
      <group ref={disc}>
        <GalaxyDust count={small ? 5000 : 11000} radius={5.5} />
      </group>
      <Core />
      {orbits.map((r) => <OrbitRing key={r} radius={r} />)}
      {layout.map((l) => <SkillPlanet key={l.skill.name} {...l} />)}
      {belt.map((b) => <SkillPlanet key={b.skill.name} {...b} />)}
    </group>
  );
}

/** Moves the whole galaxy between hero corner, full screen and receded, from scroll state. */
function Layout({ small, children }: { small: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const hero = small ? { p: [0, 3.1, -1], s: 0.58 } : { p: [3.3, -0.1, -1.2], s: 0.92 };
  // Centred slightly above middle: the tilt makes the near (bottom) edge of the disc loom larger
  const full = small ? { p: [0, -0.25, -0.5], s: 0.6 } : { p: [1.1, 0.45, -0.4], s: 0.94 };
  const back = small ? { p: [1.2, 4.6, -6], s: 0.5 } : { p: [5.2, 3.0, -7], s: 0.75 };
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const f = galaxyState.focus;
    const r = galaxyState.recede;
    const lerp = (i: number) => {
      const a = hero.p[i] + (full.p[i] - hero.p[i]) * f;
      return a + (back.p[i] - a) * r;
    };
    const sA = hero.s + (full.s - hero.s) * f;
    const s = sA + (back.s - sA) * r;
    g.position.x += (lerp(0) - g.position.x) * 0.12;
    g.position.y += (lerp(1) - g.position.y) * 0.12;
    g.position.z += (lerp(2) - g.position.z) * 0.12;
    const ns = g.scale.x + (s - g.scale.x) * 0.12;
    g.scale.setScalar(ns);
  });
  return (
    <group ref={ref} position={hero.p as [number, number, number]} scale={hero.s}>
      {children}
    </group>
  );
}

function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.035;
    camera.position.y += (2.2 + pointer.y * 0.5 - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [small, setSmall] = useState(false);
  const [eventSource, setEventSource] = useState<HTMLElement | undefined>(undefined);

  useEffect(() => {
    setSmall(window.innerWidth < 768);
    // The hero copy sits above the canvas, so listen for pointer events on the whole section.
    setEventSource(document.getElementById("home") ?? undefined);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {eventSource && (
        <Canvas
          eventSource={eventSource}
          eventPrefix="client"
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 2.2, 10], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 5]} intensity={0.9} />
          <Layout small={small}>
            <Galaxy small={small} />
          </Layout>
          <Stars count={small ? 600 : 1400} />
          <Rig />
        </Canvas>
      )}
    </div>
  );
}
