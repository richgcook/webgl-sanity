'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 130;
const CONNECTION_DISTANCE = 3.2;
const PARTICLE_SPREAD_X = 10;
const PARTICLE_SPREAD_Y = 6;
const MAX_CONNECTIONS = (PARTICLE_COUNT * (PARTICLE_COUNT - 1)) / 2;

export default function WebGLScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0a1a, 1);
    mountRef.current.appendChild(renderer.domElement);

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 10;

    // --- Particles ---
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities: THREE.Vector3[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * PARTICLE_SPREAD_X * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * PARTICLE_SPREAD_Y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.004,
          (Math.random() - 0.5) * 0.002
        )
      );
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x64ffda,
      size: 0.07,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });

    const particleMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particleMesh);

    // --- Connection Lines ---
    const linePositions = new Float32Array(MAX_CONNECTIONS * 6);
    const lineColors = new Float32Array(MAX_CONNECTIONS * 6);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
    });

    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    // --- Floating geometry in hero ---
    const torusGeo = new THREE.TorusKnotGeometry(1.4, 0.35, 120, 20);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(4.5, 0, -2);
    scene.add(torus);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // --- Mouse tracking ---
    const mouse = new THREE.Vector2(0, 0);
    const targetCameraX = { value: 0 };
    const targetCameraY = { value: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
      targetCameraX.value = mouse.x * 0.6;
      targetCameraY.value = mouse.y * 0.4;
    };
    window.addEventListener('mousemove', onMouseMove);

    // --- Animation Loop ---
    let frameId: number;
    const BOUNDS_X = PARTICLE_SPREAD_X + 2;
    const BOUNDS_Y = PARTICLE_SPREAD_Y + 2;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      // Update particles
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Soft mouse attraction
        const px = positions[i * 3];
        const py = positions[i * 3 + 1];
        const mx = mouse.x * 9;
        const my = mouse.y * 6;
        const dist = Math.hypot(mx - px, my - py);

        if (dist < 5) {
          velocities[i].x += (mx - px) * 0.000025;
          velocities[i].y += (my - py) * 0.000025;
        }

        positions[i * 3] += velocities[i].x;
        positions[i * 3 + 1] += velocities[i].y;
        positions[i * 3 + 2] += velocities[i].z;

        // Wrap at boundaries
        if (positions[i * 3] > BOUNDS_X) positions[i * 3] = -BOUNDS_X;
        else if (positions[i * 3] < -BOUNDS_X) positions[i * 3] = BOUNDS_X;
        if (positions[i * 3 + 1] > BOUNDS_Y) positions[i * 3 + 1] = -BOUNDS_Y;
        else if (positions[i * 3 + 1] < -BOUNDS_Y) positions[i * 3 + 1] = BOUNDS_Y;
        if (Math.abs(positions[i * 3 + 2]) > 2.5) velocities[i].z *= -1;

        // Speed damping
        velocities[i].multiplyScalar(0.995);
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Update connection lines
      let lineIdx = 0;
      for (let i = 0; i < PARTICLE_COUNT && lineIdx < MAX_CONNECTIONS; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT && lineIdx < MAX_CONNECTIONS; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.7;
            const base = lineIdx * 6;

            linePositions[base] = positions[i * 3];
            linePositions[base + 1] = positions[i * 3 + 1];
            linePositions[base + 2] = positions[i * 3 + 2];
            linePositions[base + 3] = positions[j * 3];
            linePositions[base + 4] = positions[j * 3 + 1];
            linePositions[base + 5] = positions[j * 3 + 2];

            // Cyan-teal color
            lineColors[base] = 0.39 * alpha;
            lineColors[base + 1] = 1.0 * alpha;
            lineColors[base + 2] = 0.85 * alpha;
            lineColors[base + 3] = 0.39 * alpha;
            lineColors[base + 4] = 1.0 * alpha;
            lineColors[base + 5] = 0.85 * alpha;

            lineIdx++;
          }
        }
      }

      lineGeo.setDrawRange(0, lineIdx * 2);
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;

      // Rotate floating torus
      torus.rotation.x += 0.003;
      torus.rotation.y += 0.005;

      // Smooth camera parallax
      camera.position.x += (targetCameraX.value - camera.position.x) * 0.03;
      camera.position.y += (targetCameraY.value - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // --- Resize ---
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      particleGeo.dispose();
      lineGeo.dispose();
      torusGeo.dispose();
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0" />;
}
