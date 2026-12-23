"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// ============================================================================
// KMITL TOEIC Quest — 3D Royal Medallion Splash Component
// คอมโพเนนต์เหรียญตรา สจล. 3 มิติ (WebGL / Three.js)
// ============================================================================
// ปรับแต่งสี ความเร็ว และเอฟเฟกต์ทั้งหมดได้ง่ายๆ จากก้อน SCENE_CONFIG ด้านล่างนี้เลยครับ
// (Edit colors, rotation speeds, and visual tuning below for live demos!)
// ============================================================================

const SCENE_CONFIG = {
  /** เส้นทางรูปตรา สจล. ในโฟลเดอร์ public/ */
  logoUrl: "/kmitl-logo.jpg",

  /** โทนสีหลักของเหรียญและวงแหวน (Hex Colors — ปรับเปลี่ยนสีโชว์สดได้เลย) */
  colors: {
    ivoryFace: "#FFFBF7",          // สีพื้นหน้าเหรียญ (Warm Cream เข้ากับพื้นหลังแอป)
    innerAccentStroke: "#F26522",  // สีขอบส้มทองด้านในหน้าเหรียญ
    innerGoldTrim: "#FFD166",      // เส้นขอบทองบางๆ รอบหน้าเหรียญ
    sideMetal: 0xe87b1e,           // สีขอบข้างเหรียญ (บรอนซ์ทอง สจล. ขัดเงา)
    outerRim: 0xf26522,            // สีขอบวงแหวนนอกสุด (KMITL Orange)
    outerRimEmissive: 0x551800,    // สีเรืองแสงอ่อนๆ ของขอบนอก
    filigreeGold: 0xffd166,        // สีวงแหวนทองคำชั้นใน (หน้า-หลัง)
    ring1Color: 0xf26522,          // สีวงโคจรที่ 1 (ส้ม สจล. เรืองแสง)
    ring1Emissive: 0xf26522,
    ring2Color: 0xffd166,          // สีวงโคจรที่ 2 (ทองอำพันอุ่น)
    ring2Emissive: 0xffb703,
    orbGold: 0xffd166,             // สีลูกแก้วพลังงาน 6 ทักษะ TOEIC
    orbOrange: 0xf26522,
    rimLight: 0xf26522,            // สีแสง Rim Light ด้านหลัง
  },

  /** การครอปรูปโลโก้ลงหน้าเหรียญวงกลม เพื่อตัดขอบตารางหมากรุกและเส้นดำซ้ายสุดออก */
  logoCrop: {
    canvasSize: 512,
    bumpSize: 256,
    clipRadius: 252,
    zoomScale: 1.075, // ซูมเข้า ~1.075 เพื่อให้เหลือเฉพาะวงกลมตรา สจล. ที่คมกริบ
    sourceOffsetX: 3, // ขยับจุดเริ่มต้นภาพต้นฉบับไปขวา 3px เพื่อหลบขอบเส้นดำ 1px ด้านซ้าย
  },

  /** จังหวะและความเร็วแอนิเมชันแต่ละเฟส (enter / hold / exit) */
  animation: {
    enterDurationSec: 1.45,            // ระยะเวลาเปิดตัว (วินาที — หมุนสง่างามนุ่มนวล)
    enterStartScale: 0.28,             // ขนาดเริ่มต้นตอนพุ่งเข้ามา
    enterStartSpinRad: -Math.PI * 1.65, // มุมหมุนเปิดตัว (ลงจอดตรงหน้า 0 rad พอดี)
    holdFloatAmplitude: 0.06,          // ระยะลอยขึ้น-ลงนุ่มๆ
    holdFloatSpeed: 1.35,              // ความเร็วการลอย
    holdSwayAmplitude: 0.12,           // มุมเอียงหายใจซ้าย-ขวา
    holdSwaySpeed: 0.95,               // ความเร็วการเอียง
    ring1SpinSpeed: 0.65,              // ความเร็วหมุนวงแหวนโคจรที่ 1
    ring2SpinSpeed: -0.48,             // ความเร็วหมุนวงแหวนโคจรที่ 2 (หมุนสวนทาง)
    exitDurationSec: 0.75,             // ระยะเวลาตอนจบ (ขยายตัวพุ่งออกนุ่มนวล)
    exitTargetScale: 1.35,             // ขนาดสูงสุดตอน exit
  },

  /** ละอองประกายไฟสีทอง-ส้มลอยขึ้น (3D Ember Particle Field) */
  particles: {
    count: 110,
    riseSpeed: 0.34,
  },
} as const;

export interface SplashLogo3DProps {
  phase: "enter" | "hold" | "exit";
  onReady?: () => void;
}

/** ฟังก์ชัน Cubic Ease-Out สำหรับแอนิเมชันนุ่มนวลระดับ AAA */
function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

/** ฟังก์ชัน Cubic Ease-In-Out สำหรับจังหวะเปลี่ยนผ่าน */
function easeInOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
}

/**
 * วาดหน้าเหรียญตรา สจล. ลงบน Offscreen Canvas (512×512)
 * พร้อมตัดขอบวงกลมสะอาดตา ไม่มีพื้นหลังตารางหมากรุกติดมา
 */
function paintMedallionFaceCanvas(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement | null
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const size = canvas.width;
  const half = size / 2;
  const clipR =
    (SCENE_CONFIG.logoCrop.clipRadius / SCENE_CONFIG.logoCrop.canvasSize) * size;

  ctx.clearRect(0, 0, size, size);

  // 1) พื้นหลังสีงาช้างอุ่น (Warm Ivory)
  ctx.fillStyle = SCENE_CONFIG.colors.ivoryFace;
  ctx.fillRect(0, 0, size, size);

  // 2) คลิปเป็นวงกลมและวาดรูปตรา สจล. (ซูมเล็กน้อยเพื่อตัดขอบตารางหมากรุก)
  ctx.save();
  ctx.beginPath();
  ctx.arc(half, half, clipR, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const srcOffset = SCENE_CONFIG.logoCrop.sourceOffsetX;
    const sx = Math.min(srcOffset, Math.max(0, img.naturalWidth - 2));
    const sy = 0;
    const sw = Math.max(1, img.naturalWidth - sx);
    const sh = img.naturalHeight;

    // ครอบคลุมเต็มกรอบสี่เหลี่ยมและซูมเพิ่ม ~1.075 เท่า
    const coverScale = Math.max(size / sw, size / sh) * SCENE_CONFIG.logoCrop.zoomScale;
    const drawW = sw * coverScale;
    const drawH = sh * coverScale;
    const dx = (size - drawW) / 2;
    const dy = (size - drawH) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, drawW, drawH);
  } else {
    // ระหว่างรอโหลดรูป วาดวงแหวนสีส้มทองรอไว้ก่อนเพื่อไม่ให้เหรียญกระพริบดำ
    const grad = ctx.createRadialGradient(half, half, size * 0.08, half, half, clipR);
    grad.addColorStop(0, SCENE_CONFIG.colors.ivoryFace);
    grad.addColorStop(0.85, "#FFF3E0");
    grad.addColorStop(1, "#FBD3A8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  ctx.restore();

  // 3) วาดวงแหวนขอบส้ม-ทองคมกริบรอบหน้าเหรียญเพื่อเชื่อมกับขอบโลหะ 3 มิติอย่างเนียนตา
  ctx.save();
  ctx.beginPath();
  ctx.arc(half, half, clipR - size * 0.008, 0, Math.PI * 2);
  ctx.strokeStyle = SCENE_CONFIG.colors.innerAccentStroke;
  ctx.lineWidth = size * 0.016;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(half, half, clipR - size * 0.022, 0, Math.PI * 2);
  ctx.strokeStyle = SCENE_CONFIG.colors.innerGoldTrim;
  ctx.lineWidth = size * 0.0055;
  ctx.globalAlpha = 0.85;
  ctx.stroke();
  ctx.restore();
}

/**
 * สร้าง Procedural Bump Map (256×256) จากหน้าเหรียญตรา สจล.
 * แปลงเส้นหมึกสีส้ม (พระมหามงกุฎและตัวอักษร) -> สีขาวนูน (255)
 * และพื้นหลังสีขาว -> สีเทากลาง (90) เพื่อให้แสงสะท้อนแบบนูน 3 มิติเวลาเหรียญหมุน!
 */
function paintProceduralBumpCanvas(
  bumpCanvas: HTMLCanvasElement,
  sourceFaceCanvas: HTMLCanvasElement
): void {
  const ctx = bumpCanvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  const size = bumpCanvas.width;
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(sourceFaceCanvas, 0, 0, size, size);

  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // คำนวณความสว่างและความอิ่มตัวของสีส้ม (ตรา สจล.)
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    const darkness = (255 - luminance) / 255;
    const orangeChroma = Math.max(0, (r - b) / 255);

    // ผสมความเข้มของเส้นตรา: พื้นหลังขาวได้ ~0, เส้นสีส้มเข้มได้ ~1
    const inkStrength = Math.min(1, darkness * 1.45 + orangeChroma * 0.65);

    // ค่าความสูง: พื้นเรียบ = 90, เส้นนูนพระมหามงกุฎและลายไทย = 255
    const heightVal = Math.round(90 + inkStrength * 165);

    data[i] = heightVal;
    data[i + 1] = heightVal;
    data[i + 2] = heightVal;
    data[i + 3] = 255;
  }

  ctx.putImageData(imageData, 0, 0);
}

/** สร้าง Texture วงกลมเรืองแสงนุ่มๆ สำหรับละอองประกายไฟ 3D (Ember Particles) */
function createEmberGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.25, "rgba(255, 224, 130, 0.92)");
    gradient.addColorStop(0.55, "rgba(242, 101, 34, 0.42)");
    gradient.addColorStop(1, "rgba(242, 101, 34, 0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Fallback UI ด้วย CSS 3D กรณีอุปกรณ์หรือเบราว์เซอร์ไม่รองรับ WebGL
 * ทำให้หน้า Splash สวยงามและไม่พังในทุกเครื่อง 100%
 */
function SplashLogoCSSFallback({ phase, onReady }: SplashLogo3DProps) {
  const readyCalledRef = useRef(false);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    if (!readyCalledRef.current) {
      readyCalledRef.current = true;
      onReadyRef.current?.();
    }
  }, []);

  const phaseTransform =
    phase === "enter"
      ? "scale-95 opacity-95"
      : phase === "exit"
      ? "scale-125 opacity-0"
      : "scale-100 opacity-100";

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center transition-all duration-700 ease-out ${phaseTransform}`}
      aria-label="KMITL Royal Medallion"
    >
      {/* วงแหวนโคจร CSS เรืองแสง */}
      <div
        className="absolute w-[78%] h-[78%] rounded-full border-2 border-[#F26522]/80 shadow-[0_0_24px_rgba(242,101,34,0.65)] animate-spin"
        style={{ animationDuration: "9s" }}
      />
      <div
        className="absolute w-[90%] h-[90%] rounded-full border border-[#FFD166]/75 shadow-[0_0_18px_rgba(255,183,3,0.45)] animate-spin"
        style={{ animationDuration: "13s", animationDirection: "reverse" }}
      />

      {/* ตัวเหรียญกลมขอบทอง-ส้มพร้อมตรา สจล. */}
      <div className="relative w-[56%] aspect-square rounded-full p-[6px] bg-gradient-to-br from-[#FFD166] via-[#F26522] to-[#B45309] shadow-[0_0_40px_rgba(242,101,34,0.55)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-[#FFFBF7] ring-2 ring-[#FFD166]/90">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SCENE_CONFIG.logoUrl}
            alt="KMITL Royal Seal"
            className="w-full h-full object-cover scale-[1.09] translate-x-[1px]"
          />
        </div>
      </div>
    </div>
  );
}

export default function SplashLogo3D({ phase, onReady }: SplashLogo3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<"enter" | "hold" | "exit">(phase);
  const onReadyRef = useRef(onReady);
  const readyCalledRef = useRef(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // อัปเดต phaseRef ทุกครั้งที่ prop `phase` เปลี่ยน โดยไม่สร้าง Scene ใหม่
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let animationFrameId = 0;
    let readyFallbackTimer: number | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const notifyReadyOnce = () => {
      if (isDisposed || readyCalledRef.current) return;
      readyCalledRef.current = true;
      if (readyFallbackTimer !== null) {
        window.clearTimeout(readyFallbackTimer);
        readyFallbackTimer = null;
      }
      onReadyRef.current?.();
    };

    // เก็บรายการ resource เพื่อ dispose ให้สะอาดหมดจดตอน unmount (ป้องกัน Memory Leak)
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    try {
      // ----------------------------------------------------------------------
      // 1. ตั้งค่า Scene, Camera และ WebGLRenderer
      // ----------------------------------------------------------------------
      const scene = new THREE.Scene();

      const initialWidth = Math.max(1, container.clientWidth);
      const initialHeight = Math.max(1, container.clientHeight);
      const initialAspect = initialWidth / initialHeight;

      const camera = new THREE.PerspectiveCamera(42, initialAspect, 0.1, 100);
      const computeCameraZ = (aspect: number) =>
        aspect < 1 ? 7.3 / Math.max(aspect, 0.62) : 7.3;
      camera.position.set(0, 0, computeCameraZ(initialAspect));

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      if (!renderer.getContext()) {
        throw new Error("WebGL context unavailable");
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(initialWidth, initialHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const domElement = renderer.domElement;
      domElement.style.width = "100%";
      domElement.style.height = "100%";
      domElement.style.display = "block";
      container.appendChild(domElement);

      const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

      // ----------------------------------------------------------------------
      // 2. สร้าง Offscreen Canvas สำหรับหน้าเหรียญ (Color) และลายนูน (Bump Map)
      // ----------------------------------------------------------------------
      const faceCanvas = document.createElement("canvas");
      faceCanvas.width = SCENE_CONFIG.logoCrop.canvasSize;
      faceCanvas.height = SCENE_CONFIG.logoCrop.canvasSize;

      const bumpCanvas = document.createElement("canvas");
      bumpCanvas.width = SCENE_CONFIG.logoCrop.bumpSize;
      bumpCanvas.height = SCENE_CONFIG.logoCrop.bumpSize;

      // วาดพื้นงาช้าง + ขอบทองเตรียมไว้ก่อนระหว่างโหลดรูป
      paintMedallionFaceCanvas(faceCanvas, null);
      paintProceduralBumpCanvas(bumpCanvas, faceCanvas);

      // Texture ด้านหน้า (+Z)
      const frontColorTex = new THREE.CanvasTexture(faceCanvas);
      frontColorTex.colorSpace = THREE.SRGBColorSpace;
      frontColorTex.anisotropy = maxAnisotropy;

      const frontBumpTex = new THREE.CanvasTexture(bumpCanvas);
      frontBumpTex.anisotropy = maxAnisotropy;

      // Texture ด้านหลัง (-Z): หมุน UV 180° เพื่อให้ตรา สจล. ด้านหลังตั้งตรงและอ่านถูกด้านเมื่อเหรียญพลิก
      const backColorTex = new THREE.CanvasTexture(faceCanvas);
      backColorTex.colorSpace = THREE.SRGBColorSpace;
      backColorTex.anisotropy = maxAnisotropy;
      backColorTex.center.set(0.5, 0.5);
      backColorTex.rotation = Math.PI;

      const backBumpTex = new THREE.CanvasTexture(bumpCanvas);
      backBumpTex.anisotropy = maxAnisotropy;
      backBumpTex.center.set(0.5, 0.5);
      backBumpTex.rotation = Math.PI;

      textures.push(frontColorTex, frontBumpTex, backColorTex, backBumpTex);

      // โหลดรูปตรา สจล. จริงจาก public/kmitl-logo.jpg แล้วอัปเดตทั้ง Color + Bump Map
      let textureReady = false;
      let enterElapsed = 0;

      const logoImg = new Image();
      logoImg.decoding = "async";
      logoImg.onload = () => {
        if (isDisposed) return;
        paintMedallionFaceCanvas(faceCanvas, logoImg);
        paintProceduralBumpCanvas(bumpCanvas, faceCanvas);
        frontColorTex.needsUpdate = true;
        frontBumpTex.needsUpdate = true;
        backColorTex.needsUpdate = true;
        backBumpTex.needsUpdate = true;
        if (!textureReady) {
          textureReady = true;
          enterElapsed = 0;
        }
      };
      logoImg.onerror = () => {
        if (isDisposed) return;
        if (!textureReady) {
          textureReady = true;
          enterElapsed = 0;
        }
      };
      logoImg.src = SCENE_CONFIG.logoUrl;

      // Fallback 600ms กันค้างหากรูปโหลดช้าเกินไป
      readyFallbackTimer = window.setTimeout(() => {
        if (isDisposed) return;
        if (!textureReady) {
          textureReady = true;
          enterElapsed = 0;
        }
        notifyReadyOnce();
      }, 600);

      // ----------------------------------------------------------------------
      // 3. สร้างกลุ่มเหรียญตรา สจล. 3 มิติ (medallionGroup)
      // ----------------------------------------------------------------------
      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      const medallionGroup = new THREE.Group();
      rootGroup.add(medallionGroup);

      // 3.1 ตัวเหรียญทรงกระบอกโลหะหนา (CylinderGeometry)
      const cylinderGeo = new THREE.CylinderGeometry(1.42, 1.42, 0.22, 48);
      geometries.push(cylinderGeo);

      const sideMetalMat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.sideMetal,
        metalness: 0.92,
        roughness: 0.22,
      });

      const frontFaceMat = new THREE.MeshStandardMaterial({
        map: frontColorTex,
        bumpMap: frontBumpTex,
        bumpScale: 0.045,
        metalness: 0.16,
        roughness: 0.28,
      });

      const backFaceMat = new THREE.MeshStandardMaterial({
        map: backColorTex,
        bumpMap: backBumpTex,
        bumpScale: 0.045,
        metalness: 0.16,
        roughness: 0.28,
      });
      materials.push(sideMetalMat, frontFaceMat, backFaceMat);

      const medallionCylinder = new THREE.Mesh(cylinderGeo, [
        sideMetalMat,
        frontFaceMat,
        backFaceMat,
      ]);
      // หมุน X=+90°, Y=+90° เพื่อให้หน้าตัดหันเข้าหากล้อง (+Z/-Z) และพระมหามงกุฎตั้งตรงพอดี
      medallionCylinder.rotation.set(Math.PI / 2, Math.PI / 2, 0);
      medallionGroup.add(medallionCylinder);

      // 3.2 ขอบโลหะนูนด้านนอกสีส้ม-ทอง สจล. (Beveled Outer Metallic Rim)
      const outerRimGeo = new THREE.TorusGeometry(1.45, 0.11, 16, 64);
      geometries.push(outerRimGeo);

      const outerRimMat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.outerRim,
        emissive: SCENE_CONFIG.colors.outerRimEmissive,
        emissiveIntensity: 0.35,
        metalness: 0.9,
        roughness: 0.18,
      });
      materials.push(outerRimMat);

      const outerRimMesh = new THREE.Mesh(outerRimGeo, outerRimMat);
      medallionGroup.add(outerRimMesh);

      // 3.3 วงแหวนทองคำลายขอบด้านในทั้งหน้าและหลัง (Inner Golden Filigree Halo Rims)
      const innerHaloGeo = new THREE.TorusGeometry(1.36, 0.032, 12, 56);
      geometries.push(innerHaloGeo);

      const innerHaloMat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.filigreeGold,
        emissive: 0x3d2600,
        emissiveIntensity: 0.22,
        metalness: 0.95,
        roughness: 0.14,
      });
      materials.push(innerHaloMat);

      const frontHalo = new THREE.Mesh(innerHaloGeo, innerHaloMat);
      frontHalo.position.z = 0.115;
      medallionGroup.add(frontHalo);

      const backHalo = new THREE.Mesh(innerHaloGeo, innerHaloMat);
      backHalo.position.z = -0.115;
      medallionGroup.add(backHalo);

      // ----------------------------------------------------------------------
      // 4. วงแหวนโคจรไจโรสโคปคู่ + ลูกแก้วพลังงาน 6 ทักษะ TOEIC
      // ----------------------------------------------------------------------
      const orbitalsGroup = new THREE.Group();
      rootGroup.add(orbitalsGroup);

      // วงแหวนที่ 1 (ส้ม สจล. เรืองแสง)
      const ring1Pivot = new THREE.Group();
      ring1Pivot.rotation.set(0.48, 0.28, 0.15);
      orbitalsGroup.add(ring1Pivot);

      const ring1Geo = new THREE.TorusGeometry(2.02, 0.026, 12, 64);
      geometries.push(ring1Geo);

      const ring1Mat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.ring1Color,
        emissive: SCENE_CONFIG.colors.ring1Emissive,
        emissiveIntensity: 1.1,
        metalness: 0.8,
        roughness: 0.2,
        transparent: true,
        opacity: 0.96,
      });
      materials.push(ring1Mat);

      const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1Pivot.add(ring1Mesh);

      // วงแหวนที่ 2 (ทองแชมเปญเอียงสวนทาง)
      const ring2Pivot = new THREE.Group();
      ring2Pivot.rotation.set(-0.56, -0.34, -0.22);
      orbitalsGroup.add(ring2Pivot);

      const ring2Geo = new THREE.TorusGeometry(2.38, 0.018, 12, 64);
      geometries.push(ring2Geo);

      const ring2Mat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.ring2Color,
        emissive: SCENE_CONFIG.colors.ring2Emissive,
        emissiveIntensity: 0.85,
        metalness: 0.85,
        roughness: 0.18,
        transparent: true,
        opacity: 0.85,
      });
      materials.push(ring2Mat);

      const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2Pivot.add(ring2Mesh);

      // ลูกแก้วพลังงานสีทอง-ส้ม 6 ดวง (แทน 6 ทักษะ TOEIC: 3 ดวงบน ring1 + 3 ดวงบน ring2)
      const orbGeo = new THREE.SphereGeometry(0.065, 12, 12);
      geometries.push(orbGeo);

      const orbGoldMat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.orbGold,
        emissive: 0xffb703,
        emissiveIntensity: 1.35,
        metalness: 0.5,
        roughness: 0.15,
      });
      const orbOrangeMat = new THREE.MeshStandardMaterial({
        color: SCENE_CONFIG.colors.orbOrange,
        emissive: 0xf26522,
        emissiveIntensity: 1.4,
        metalness: 0.5,
        roughness: 0.15,
      });
      materials.push(orbGoldMat, orbOrangeMat);

      const orbMeshes: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const angle1 = (i / 3) * Math.PI * 2;
        const orb1 = new THREE.Mesh(orbGeo, i % 2 === 0 ? orbGoldMat : orbOrangeMat);
        orb1.position.set(Math.cos(angle1) * 2.02, Math.sin(angle1) * 2.02, 0);
        ring1Pivot.add(orb1);
        orbMeshes.push(orb1);

        const angle2 = (i / 3) * Math.PI * 2 + Math.PI / 3;
        const orb2 = new THREE.Mesh(orbGeo, i % 2 === 0 ? orbOrangeMat : orbGoldMat);
        orb2.position.set(Math.cos(angle2) * 2.38, Math.sin(angle2) * 2.38, 0);
        ring2Pivot.add(orb2);
        orbMeshes.push(orb2);
      }

      // ----------------------------------------------------------------------
      // 5. ทุ่งละอองประกายไฟสีทอง-ส้ม 3 มิติ (Rising Ember Particle Field)
      // ----------------------------------------------------------------------
      const particleCount = SCENE_CONFIG.particles.count;
      const particlePositions = new Float32Array(particleCount * 3);
      const particleColors = new Float32Array(particleCount * 3);
      const particleSpeeds = new Float32Array(particleCount);
      const particlePhases = new Float32Array(particleCount);

      const colorPalette = [
        new THREE.Color(0xffd166), // ทองสว่าง
        new THREE.Color(0xffb703), // อำพันอุ่น
        new THREE.Color(0xf26522), // ส้ม สจล.
        new THREE.Color(0xfffbf7), // ประกายครีมอุ่น
      ];

      for (let i = 0; i < particleCount; i++) {
        const radius = 1.65 + Math.random() * 2.45;
        const theta = Math.random() * Math.PI * 2;
        const y = (Math.random() - 0.5) * 5.2;

        particlePositions[i * 3] = Math.cos(theta) * radius;
        particlePositions[i * 3 + 1] = y;
        particlePositions[i * 3 + 2] = Math.sin(theta) * radius * 0.72 - 0.35;

        const chosenColor = colorPalette[i % colorPalette.length];
        particleColors[i * 3] = chosenColor.r;
        particleColors[i * 3 + 1] = chosenColor.g;
        particleColors[i * 3 + 2] = chosenColor.b;

        particleSpeeds[i] = 0.55 + Math.random() * 0.95;
        particlePhases[i] = Math.random() * Math.PI * 2;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3)
      );
      particleGeo.setAttribute(
        "color",
        new THREE.BufferAttribute(particleColors, 3)
      );
      geometries.push(particleGeo);

      const emberTexture = createEmberGlowTexture();
      textures.push(emberTexture);

      const particleMat = new THREE.PointsMaterial({
        size: 0.145,
        map: emberTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      materials.push(particleMat);

      const emberPoints = new THREE.Points(particleGeo, particleMat);
      scene.add(emberPoints);

      // ----------------------------------------------------------------------
      // 6. การจัดแสงสตูดิโอระดับภาพยนตร์ (Dramatic Studio Lighting)
      // ----------------------------------------------------------------------
      // แสงสว่างรอบทิศอุ่นๆ ให้หน้าเหรียญงาช้างคมชัด
      const ambientLight = new THREE.AmbientLight(0xfff4e4, 0.82);
      scene.add(ambientLight);

      const hemiLight = new THREE.HemisphereLight(0xfff6e8, 0x4a1d08, 0.85);
      scene.add(hemiLight);

      // แสงหลักด้านหน้าเบาๆ ช่วยดึงความคมชัดของตราพระมหามงกุฎ
      const frontDirLight = new THREE.DirectionalLight(0xfff9f0, 1.15);
      frontDirLight.position.set(1.2, 2.5, 5.5);
      scene.add(frontDirLight);

      // แสง Key PointLight ที่กวาดจากซ้ายไปขวาผ่านลายนูนพระมหามงกุฎ
      const sweepingKeyLight = new THREE.PointLight(0xfff4d6, 36, 18, 2);
      sweepingKeyLight.position.set(-3.4, 1.4, 3.8);
      scene.add(sweepingKeyLight);

      // แสง KMITL Orange Rim Light จากด้านหลังขวา เพิ่มความหรูหราให้ขอบโลหะ
      const orangeRimLight = new THREE.PointLight(
        SCENE_CONFIG.colors.rimLight,
        44,
        16,
        2
      );
      orangeRimLight.position.set(3.2, 1.8, -2.5);
      scene.add(orangeRimLight);

      // แสง Fill Light อุ่น-นวล จากด้านล่างซ้าย เพิ่มมิติความลึกให้ตัวเหรียญ
      const bottomFillLight = new THREE.PointLight(0xffd6a5, 20, 16, 2);
      bottomFillLight.position.set(-3.1, -2.2, 2.8);
      scene.add(bottomFillLight);

      // ----------------------------------------------------------------------
      // 7. Responsive ResizeObserver (ปรับขนาดคมชัดอัตโนมัติทุกขนาดหน้าจอ)
      // ----------------------------------------------------------------------
      resizeObserver = new ResizeObserver((entries) => {
        if (isDisposed || !renderer) return;
        for (const entry of entries) {
          const width = Math.max(1, Math.floor(entry.contentRect.width));
          const height = Math.max(1, Math.floor(entry.contentRect.height));
          const aspect = width / height;
          camera.aspect = aspect;
          camera.position.z = computeCameraZ(aspect);
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
        }
      });
      resizeObserver.observe(container);

      // ----------------------------------------------------------------------
      // 8. ลูปแอนิเมชันหลัก (Cinematic Animation Loop)
      // ----------------------------------------------------------------------
      let prevTimeMs = performance.now();
      let totalTime = 0;
      let holdElapsed = 0;
      let exitElapsed = 0;

      // เก็บค่า state ล่าสุดเพื่อส่งต่อจังหวะระหว่าง phase อย่างนุ่มนวลไม่กระตุก
      let currentScale: number = SCENE_CONFIG.animation.enterStartScale;
      let currentMedallionY: number = 0;
      let currentMedallionRotY: number = SCENE_CONFIG.animation.enterStartSpinRad;
      let currentMedallionRotX: number = 0.25;
      let currentOrbitScale: number = 0.48;
      let exitInitialized = false;
      let exitStartScale: number = 1.0;
      let exitStartOrbitScale: number = 1.0;
      let exitStartY: number = 0;

      const animate = (nowMs: number) => {
        if (isDisposed || !renderer) return;
        animationFrameId = window.requestAnimationFrame(animate);

        // จำกัด dt ไม่เกิน 0.05 วินาที เผื่อผู้ใช้สลับแท็บกลับมาแล้วแอนิเมชันไม่กระโดด
        const dt = Math.min(0.05, Math.max(0.001, (nowMs - prevTimeMs) / 1000));
        prevTimeMs = nowMs;
        totalTime += dt;

        const currentPhase = phaseRef.current;

        if (currentPhase === "enter") {
          exitInitialized = false;
          exitElapsed = 0;
          ring1Mat.opacity = 0.96;
          ring2Mat.opacity = 0.85;

          if (textureReady) {
            enterElapsed += dt;
          }
          const progress = Math.min(
            1,
            enterElapsed / SCENE_CONFIG.animation.enterDurationSec
          );
          const eased = easeOutCubic(progress);

          currentScale = THREE.MathUtils.lerp(
            SCENE_CONFIG.animation.enterStartScale,
            1.0,
            eased
          );
          currentMedallionRotY = THREE.MathUtils.lerp(
            SCENE_CONFIG.animation.enterStartSpinRad,
            0,
            eased
          );
          currentMedallionRotX = THREE.MathUtils.lerp(0.28, 0, eased);
          currentMedallionY = THREE.MathUtils.lerp(-0.22, 0, eased);
          currentOrbitScale = THREE.MathUtils.lerp(0.45, 1.0, eased);

          // กวาดแสง Key Light จากซ้ายไปขวาระหว่างเปิดตัวให้พระมหามงกุฎแวววาว
          sweepingKeyLight.position.x = THREE.MathUtils.lerp(-3.8, 3.2, easeInOutCubic(progress));
          sweepingKeyLight.position.y = 1.45 + Math.sin(progress * Math.PI) * 0.65;
        } else if (currentPhase === "hold") {
          exitInitialized = false;
          exitElapsed = 0;
          ring1Mat.opacity = 0.96;
          ring2Mat.opacity = 0.85;

          holdElapsed += dt;

          // นุ่มนวลเข้าสู่ค่า hold (กรณี phase เปลี่ยนก่อน enter จบพอดี)
          const targetScale = 1.0;
          const targetY =
            Math.sin(holdElapsed * SCENE_CONFIG.animation.holdFloatSpeed) *
            SCENE_CONFIG.animation.holdFloatAmplitude;
          const targetRotY =
            Math.sin(holdElapsed * SCENE_CONFIG.animation.holdSwaySpeed) *
            SCENE_CONFIG.animation.holdSwayAmplitude;
          const targetRotX =
            Math.cos(holdElapsed * 0.95) * 0.055;

          const blend = 1 - Math.exp(-6.5 * dt);
          currentScale = THREE.MathUtils.lerp(currentScale, targetScale, blend);
          currentMedallionY = THREE.MathUtils.lerp(currentMedallionY, targetY, blend);
          currentMedallionRotY = THREE.MathUtils.lerp(currentMedallionRotY, targetRotY, blend);
          currentMedallionRotX = THREE.MathUtils.lerp(currentMedallionRotX, targetRotX, blend);
          currentOrbitScale = THREE.MathUtils.lerp(currentOrbitScale, 1.0, blend);

          // แสง Key Light กวาดสะท้อนลายนูนพระมหามงกุฎต่อเนื่องแบบนุ่มนวล
          sweepingKeyLight.position.x = Math.sin(holdElapsed * 1.15) * 3.4;
          sweepingKeyLight.position.y = 1.35 + Math.cos(holdElapsed * 0.85) * 0.55;
        } else {
          // phase === "exit"
          if (!exitInitialized) {
            exitInitialized = true;
            exitStartScale = currentScale;
            exitStartOrbitScale = currentOrbitScale;
            exitStartY = currentMedallionY;
          }

          exitElapsed += dt;
          const progress = Math.min(
            1,
            exitElapsed / SCENE_CONFIG.animation.exitDurationSec
          );
          const eased = easeOutCubic(progress);

          currentScale = THREE.MathUtils.lerp(
            exitStartScale,
            SCENE_CONFIG.animation.exitTargetScale,
            eased
          );
          currentOrbitScale = THREE.MathUtils.lerp(exitStartOrbitScale, 1.72, eased);
          currentMedallionRotY += dt * 1.1;
          currentMedallionY = THREE.MathUtils.lerp(exitStartY, 0.12, eased);

          // ค่อยๆ จางวงแหวนโคจรตอนขยายออก
          ring1Mat.opacity = THREE.MathUtils.lerp(0.96, 0.15, eased);
          ring2Mat.opacity = THREE.MathUtils.lerp(0.85, 0.1, eased);
        }

        // นำค่าที่คำนวณไปอัปเดตตัวเหรียญและวงแหวน
        medallionGroup.scale.setScalar(currentScale);
        medallionGroup.position.y = currentMedallionY;
        medallionGroup.rotation.y = currentMedallionRotY;
        medallionGroup.rotation.x = currentMedallionRotX;

        orbitalsGroup.scale.setScalar(currentOrbitScale);
        orbitalsGroup.position.y = currentMedallionY * 0.65;

        // หมุนวงแหวนโคจรไจโรสโคปคู่ + ลูกแก้ว 6 ทักษะ
        const exitSpeedBoost = currentPhase === "exit" ? 1.9 : 1.0;
        ring1Pivot.rotation.z += dt * SCENE_CONFIG.animation.ring1SpinSpeed * exitSpeedBoost;
        ring1Pivot.rotation.y += dt * 0.24 * exitSpeedBoost;

        ring2Pivot.rotation.z += dt * SCENE_CONFIG.animation.ring2SpinSpeed * exitSpeedBoost;
        ring2Pivot.rotation.x += dt * 0.18 * exitSpeedBoost;

        // ลูกแก้วพลังงาน 6 ดวงเต้นระยิบเบาๆ
        for (let i = 0; i < orbMeshes.length; i++) {
          const pulse = 0.92 + Math.sin(totalTime * 3.2 + i * 1.05) * 0.16;
          orbMeshes[i].scale.setScalar(pulse);
        }

        // อัปเดตละอองประกายไฟ 3 มิติให้ลอยขึ้นและส่ายเบาๆ
        const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const emberBoost = currentPhase === "exit" ? 2.4 : 1.0;

        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          arr[idx + 1] +=
            dt * SCENE_CONFIG.particles.riseSpeed * particleSpeeds[i] * emberBoost;
          arr[idx] += Math.sin(totalTime * 1.4 + particlePhases[i]) * dt * 0.11;

          // วนกลับลงด้านล่างเมื่อลอยพ้นกรอบด้านบน
          if (arr[idx + 1] > 2.75) {
            arr[idx + 1] = -2.75;
          }
        }
        posAttr.needsUpdate = true;
        emberPoints.rotation.y = totalTime * 0.08;

        renderer.render(scene, camera);

        if (textureReady && !readyCalledRef.current) {
          notifyReadyOnce();
        }
      };

      animationFrameId = window.requestAnimationFrame(animate);
    } catch {
      // หาก WebGL ใช้งานไม่ได้ ให้สลับไปแสดง CSS 3D Fallback อัตโนมัติ
      if (readyFallbackTimer !== null) {
        window.clearTimeout(readyFallbackTimer);
        readyFallbackTimer = null;
      }
      setWebglFailed(true);
    }

    // ------------------------------------------------------------------------
    // 9. ทำความสะอาดหน่วยความจำ GPU ทั้งหมดเมื่อ Component ถูกถอดออก
    // ------------------------------------------------------------------------
    return () => {
      isDisposed = true;
      if (readyFallbackTimer !== null) {
        window.clearTimeout(readyFallbackTimer);
        readyFallbackTimer = null;
      }
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      for (const geo of geometries) {
        geo.dispose();
      }
      for (const mat of materials) {
        mat.dispose();
      }
      for (const tex of textures) {
        tex.dispose();
      }
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <SplashLogoCSSFallback
        phase={phase}
        onReady={() => {
          if (!readyCalledRef.current) {
            readyCalledRef.current = true;
            onReadyRef.current?.();
          }
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none pointer-events-none"
      aria-label="KMITL TOEIC Quest 3D Royal Medallion"
    />
  );
}
