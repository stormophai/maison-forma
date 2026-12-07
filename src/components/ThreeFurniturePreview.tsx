"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw } from "lucide-react";
import { ThreeDShape } from "@/types/catalog";

interface ThreeFurniturePreviewProps {
  shape: ThreeDShape;
  colorHex: string;
  productName: string;
}

function buildSculpturalMesh(shape: ThreeDShape, colorHex: string): THREE.Group {
  const group = new THREE.Group();

  const primaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colorHex || "#455BFF"),
    roughness: 0.45,
    metalness: 0.08,
  });

  const woodMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#8B684C"),
    roughness: 0.55,
    metalness: 0.05,
  });

  const charcoalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#20201E"),
    roughness: 0.35,
    metalness: 0.45,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#D4AF37"),
    roughness: 0.25,
    metalness: 0.85,
  });

  if (shape === "sofa") {
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 1.0), charcoalMat);
    base.position.y = 0.22;
    group.add(base);

    const cushionGeo = new THREE.BoxGeometry(1.12, 0.32, 0.92);
    const leftC = new THREE.Mesh(cushionGeo, primaryMat);
    leftC.position.set(-0.58, 0.48, 0.02);
    const rightC = new THREE.Mesh(cushionGeo, primaryMat);
    rightC.position.set(0.58, 0.48, 0.02);
    group.add(leftC, rightC);

    const back = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.58, 0.28), primaryMat);
    back.position.set(0, 0.72, -0.36);
    group.add(back);

    const armGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.96, 24);
    const armL = new THREE.Mesh(armGeo, primaryMat);
    armL.rotation.x = Math.PI / 2;
    armL.position.set(-1.16, 0.56, 0);
    const armR = new THREE.Mesh(armGeo, primaryMat);
    armR.rotation.x = Math.PI / 2;
    armR.position.set(1.16, 0.56, 0);
    group.add(armL, armR);
  } else if (shape === "chair") {
    const legGeo = new THREE.CylinderGeometry(0.035, 0.025, 0.55, 16);
    [
      [-0.38, 0.27, 0.34],
      [0.38, 0.27, 0.34],
      [-0.38, 0.27, -0.34],
      [0.38, 0.27, -0.34],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, woodMat);
      leg.position.set(x, y, z);
      group.add(leg);
    });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.78), primaryMat);
    seat.position.set(0, 0.56, 0);
    const back = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.44, 0.32, 24, 1, true, Math.PI * 0.65, Math.PI * 0.7),
      primaryMat
    );
    back.material.side = THREE.DoubleSide;
    back.position.set(0, 0.88, -0.05);
    group.add(seat, back);
  } else if (shape === "table") {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.09, 48), primaryMat);
    top.scale.set(1.25, 1, 0.82);
    top.position.y = 0.92;
    const pillarL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.88, 28), woodMat);
    pillarL.position.set(-0.62, 0.44, 0);
    const pillarR = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.88, 28), woodMat);
    pillarR.position.set(0.62, 0.44, 0);
    group.add(top, pillarL, pillarR);
  } else if (shape === "lamp") {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.08, 32), charcoalMat);
    base.position.y = 0.04;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 16), brassMat);
    stem.position.y = 0.82;
    const shade = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 24), primaryMat);
    shade.position.y = 1.68;
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.03, 16, 48),
      new THREE.MeshStandardMaterial({
        color: "#FFF4D6",
        emissive: new THREE.Color("#FFE5A3"),
        emissiveIntensity: 0.45,
      })
    );
    halo.rotation.x = Math.PI / 2.4;
    halo.position.y = 1.66;
    group.add(base, stem, shade, halo);
  } else if (shape === "cabinet") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 0.62), woodMat);
    body.position.y = 0.56;
    const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.66, 0.04), primaryMat);
    doorL.position.set(-0.68, 0.56, 0.32);
    const doorR = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.66, 0.04), primaryMat);
    doorR.position.set(0.68, 0.56, 0.32);
    const legGeo = new THREE.CylinderGeometry(0.04, 0.03, 0.24, 16);
    [
      [-0.9, 0.12, 0.22],
      [0.9, 0.12, 0.22],
      [-0.9, 0.12, -0.22],
      [0.9, 0.12, -0.22],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, charcoalMat);
      leg.position.set(x, y, z);
      group.add(leg);
    });
    group.add(body, doorL, doorR);
  } else if (shape === "bed") {
    const platform = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 2.35), woodMat);
    platform.position.y = 0.16;
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.24, 2.02), primaryMat);
    mattress.position.set(0, 0.38, 0.08);
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 0.18), primaryMat);
    headboard.position.set(0, 0.58, -1.04);
    group.add(platform, mattress, headboard);
  } else if (shape === "vessel") {
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.06, 40), woodMat);
    tray.position.y = 0.06;
    const v1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.82, 32), primaryMat);
    v1.position.set(-0.24, 0.48, 0);
    const v2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 24), charcoalMat);
    v2.position.set(0.28, 0.31, 0.16);
    const v3 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.52, 28), brassMat);
    v3.position.set(0.18, 0.34, -0.24);
    group.add(tray, v1, v2, v3);
  } else {
    // desk
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.96), woodMat);
    top.position.y = 0.88;
    const organizer = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.09, 0.2), primaryMat);
    organizer.position.set(0, 0.94, -0.32);
    const legGeo = new THREE.CylinderGeometry(0.055, 0.04, 0.84, 18);
    [
      [-0.92, 0.42, 0.36],
      [0.92, 0.42, 0.36],
      [-0.92, 0.42, -0.36],
      [0.92, 0.42, -0.36],
    ].forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, charcoalMat);
      leg.position.set(x, y, z);
      group.add(leg);
    });
    group.add(top, organizer);
  }

  return group;
}

export function ThreeFurniturePreview({
  shape,
  colorHex,
  productName,
}: ThreeFurniturePreviewProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#ECE4D6");

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.8, 2.0, 3.4);
    camera.lookAt(0, 0.55, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambient = new THREE.AmbientLight("#FFF9F0", 1.15);
    const keyLight = new THREE.DirectionalLight("#FFFFFF", 1.5);
    keyLight.position.set(4, 6, 4);
    const fillLight = new THREE.DirectionalLight("#C8B8FF", 0.65);
    fillLight.position.set(-4, 3, -3);
    scene.add(ambient, keyLight, fillLight);

    // Circular architectural plinth
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.82, 0.08, 56),
      new THREE.MeshStandardMaterial({
        color: "#F6F1E8",
        roughness: 0.75,
        metalness: 0.02,
      })
    );
    plinth.position.y = -0.04;
    scene.add(plinth);

    const furniture = buildSculpturalMesh(shape, colorHex);
    scene.add(furniture);

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.55;
    let targetRotX = 0.08;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.012;
      targetRotX = Math.max(-0.35, Math.min(0.45, targetRotX + dy * 0.008));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRotateRef.current && !isDragging) {
        targetRotY += 0.006;
      }
      furniture.rotation.y += (targetRotY - furniture.rotation.y) * 0.09;
      furniture.rotation.x += (targetRotX - furniture.rotation.x) * 0.09;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [shape, colorHex]);

  return (
    <div className="relative h-full w-full rounded-[24px] overflow-hidden bg-[#ECE4D6] border border-[#20201E]/15">
      <div
        ref={mountRef}
        aria-label={`Interactive 3D spatial study of ${productName}`}
        data-cursor="DRAG"
        className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
      />
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <span className="rounded-full bg-[#F6F1E8]/90 backdrop-blur-sm border border-[#20201E]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#20201E]">
          Drag to Orbit · Colorway Synced
        </span>
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#20201E] text-[#F6F1E8] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-[#455BFF] transition-colors cursor-pointer"
        >
          <RotateCw className={`w-3 h-3 ${autoRotate ? "animate-spin" : ""}`} />
          {autoRotate ? "Orbit On" : "Orbit Paused"}
        </button>
      </div>
    </div>
  );
}
