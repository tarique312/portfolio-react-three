import React, { useRef, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';

// Helper to define morph target positions for index & layout
const getLayoutPos = (index: number, layoutId: number, time: number, count: number) => {
  const cols = 16;
  const rows = 16;
  const col = index % cols;
  const row = Math.floor(index / cols);
  const pos = new THREE.Vector3();

  if (layoutId === 0) {
    // Phase 0: Home (Gentle wave grid layout)
    const spacingX = 0.45;
    const spacingY = 0.45;
    pos.x = (col - (cols - 1) / 2) * spacingX;
    pos.y = (row - (rows - 1) / 2) * spacingY;
    pos.z = Math.sin(col * 0.4 + time * 1.0) * 0.15 + Math.cos(row * 0.4 + time * 0.8) * 0.15;
  } else if (layoutId === 1) {
    // Phase 1: Experience (Vertical helical timeline column)
    const angle = row * 0.38 + time * 0.4;
    const radius = 1.0 + Math.sin(col * 0.5) * 0.25;
    pos.x = Math.sin(angle) * radius;
    pos.y = (row - (rows - 1) / 2) * 0.35;
    pos.z = Math.cos(angle) * radius;
  } else if (layoutId === 2) {
    // Phase 2: Projects (Expanded grid spacing with scroll wave depth)
    const spacingX = 0.65;
    const spacingY = 0.65;
    pos.x = (col - (cols - 1) / 2) * spacingX;
    pos.y = (row - (rows - 1) / 2) * spacingY;
    pos.z = Math.sin(col * 0.6 + time * 1.5) * 0.35 + Math.cos(row * 0.6 + time * 1.2) * 0.2;
  } else if (layoutId === 3) {
    // Phase 3: Skills (Dense central sphere cluster)
    const phi = Math.acos(-1 + (2 * index) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    const r = 1.35 + Math.sin(time * 0.8 + index * 0.05) * 0.08;
    pos.x = r * Math.cos(theta) * Math.sin(phi);
    pos.y = r * Math.sin(theta) * Math.sin(phi);
    pos.z = r * Math.cos(phi);
  } else {
    // Phase 4: Contact (Constellation field - high entropy distribution)
    const seed = index * 735.253;
    const rx = Math.sin(seed) * 3.6;
    const ry = Math.cos(seed * 0.77) * 2.6;
    const rz = Math.sin(seed * 1.45) * 2.2;
    pos.x = rx + Math.sin(time * 0.7 + index * 0.05) * 0.2;
    pos.y = ry + Math.cos(time * 0.5 + index * 0.03) * 0.2;
    pos.z = rz + Math.sin(time * 0.9 + index * 0.08) * 0.15;
  }
  return pos;
};

// Child Mesh simulation logic
const GridBackplaneMesh: React.FC<{
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
}> = ({ mouseRef }) => {
  const { viewport } = useThree();
  const instancedMeshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Core Zustand state selectors
  const hoveredProjectId = useStore((state) => state.hoveredProjectId);
  const hoveredSkillCategory = useStore((state) => state.hoveredSkillCategory);

  const cols = 16;
  const rows = 16;
  const count = cols * rows;

  // Track scroll coordinates smoothly
  const currentScroll = useRef(0);
  const targetScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pre-allocate position, velocity, and highlight state buffers
  const grid = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const intensity = new Float32Array(count); // Lerp highlights (0 -> 1)
    
    // Initialize starting layout positions
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const initialPos = getLayoutPos(i, 0, 0, count);
      pos[idx] = initialPos.x;
      pos[idx + 1] = initialPos.y;
      pos[idx + 2] = initialPos.z;
      
      vel[idx] = 0;
      vel[idx + 1] = 0;
      vel[idx + 2] = 0;

      intensity[i] = 0;
    }
    return { pos, vel, intensity };
  }, []);

  // Pre-allocate line segments (horizontal and vertical links)
  const lineSegmentsCount = (cols - 1) * rows + cols * (rows - 1);
  const linePositions = useMemo(() => new Float32Array(lineSegmentsCount * 2 * 3), []);
  const lineColors = useMemo(() => new Float32Array(lineSegmentsCount * 2 * 3), []);

  // Reusable helper objects to avoid gc overhead
  const tempMatrix = useMemo(() => new THREE.Matrix4(), []);
  const tempPosition = useMemo(() => new THREE.Vector3(), []);
  const tempScale = useMemo(() => new THREE.Vector3(), []);
  const tempRotation = useMemo(() => new THREE.Euler(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const mouse3D = useMemo(() => new THREE.Vector3(), []);
  const direction = useMemo(() => new THREE.Vector3(), []);

  // Define color references
  const colorDefault = useMemo(() => new THREE.Color('#3f3f46'), []); // Zinc 400
  const colorOAP = useMemo(() => new THREE.Color('#22c55e'), []); // Neon Green
  const colorMevakart = useMemo(() => new THREE.Color('#06b6d4'), []); // Cyan
  
  const colorFrontend = useMemo(() => new THREE.Color('#a78bfa'), []); // Violet
  const colorBackend = useMemo(() => new THREE.Color('#f59e0b'), []); // Amber
  const colorDatabase = useMemo(() => new THREE.Color('#fb7185'), []); // Rose
  const colorCloud = useMemo(() => new THREE.Color('#10b981'), []); // Emerald

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const time = state.clock.getElapsedTime();

    // Lerp scroll progress with soft inertia
    currentScroll.current = THREE.MathUtils.lerp(currentScroll.current, targetScroll.current, dt * 5);

    // Project camera position and orientation based on scroll progress
    const scrollP = currentScroll.current;
    const targetCamPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3();

    if (scrollP < 0.25) {
      const t = scrollP / 0.25;
      targetCamPos.set(
        THREE.MathUtils.lerp(0, 0.8, t),
        THREE.MathUtils.lerp(0, 0.4, t),
        THREE.MathUtils.lerp(4.5, 4.1, t)
      );
      targetLookAt.set(
        THREE.MathUtils.lerp(0, 0.15, t),
        THREE.MathUtils.lerp(0, -0.05, t),
        0
      );
    } else if (scrollP < 0.5) {
      const t = (scrollP - 0.25) / 0.25;
      targetCamPos.set(
        THREE.MathUtils.lerp(0.8, -0.7, t),
        THREE.MathUtils.lerp(0.4, -0.4, t),
        THREE.MathUtils.lerp(4.1, 4.3, t)
      );
      targetLookAt.set(
        THREE.MathUtils.lerp(0.15, -0.15, t),
        THREE.MathUtils.lerp(-0.05, -0.1, t),
        0
      );
    } else if (scrollP < 0.75) {
      const t = (scrollP - 0.5) / 0.25;
      targetCamPos.set(
        THREE.MathUtils.lerp(-0.7, 0.0, t),
        THREE.MathUtils.lerp(-0.4, 0.0, t),
        THREE.MathUtils.lerp(4.3, 3.5, t)
      );
      targetLookAt.set(
        THREE.MathUtils.lerp(-0.15, 0, t),
        THREE.MathUtils.lerp(-0.1, 0, t),
        0
      );
    } else {
      const t = (scrollP - 0.75) / 0.25;
      targetCamPos.set(
        THREE.MathUtils.lerp(0.0, 0.6, t),
        THREE.MathUtils.lerp(0.0, -0.7, t),
        THREE.MathUtils.lerp(3.5, 4.6, t)
      );
      targetLookAt.set(
        0,
        THREE.MathUtils.lerp(0, -0.15, t),
        0
      );
    }

    state.camera.position.lerp(targetCamPos, dt * 3.5);
    state.camera.lookAt(targetLookAt);

    // Compute active layout IDs and interpolation factor
    const rawPhase = scrollP * 4; // 0 to 4 range
    const basePhase = Math.floor(rawPhase);
    const nextPhase = Math.min(basePhase + 1, 4);
    const mixFactor = rawPhase - basePhase;

    // Track mouse coordinate offsets
    const mouseX = (mouseRef.current.x * viewport.width) / 2;
    const mouseY = (mouseRef.current.y * viewport.height) / 2;
    mouse3D.set(mouseX, mouseY, 0);

    // Physics integration & instance matrices computation
    for (let i = 0; i < count; i++) {
      const idx = i * 3;

      // 1. Calculate anchor positions for current scroll phase
      const p1 = getLayoutPos(i, basePhase, time, count);
      const p2 = getLayoutPos(i, nextPhase, time, count);
      const anchorX = THREE.MathUtils.lerp(p1.x, p2.x, mixFactor);
      const anchorY = THREE.MathUtils.lerp(p1.y, p2.y, mixFactor);
      const anchorz = THREE.MathUtils.lerp(p1.z, p2.z, mixFactor);

      // 2. Hover highlights evaluation
      let isHighlighted = false;
      let targetColor = colorDefault;

      if (hoveredProjectId) {
        if (hoveredProjectId === 'proj-oap' && i < 128) {
          isHighlighted = true;
          targetColor = colorOAP;
        } else if (hoveredProjectId === 'proj-mevakart' && i >= 128) {
          isHighlighted = true;
          targetColor = colorMevakart;
        }
      } else if (hoveredSkillCategory) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        if (hoveredSkillCategory === 'frontend' && col < 8 && row < 8) {
          isHighlighted = true;
          targetColor = colorFrontend;
        } else if (hoveredSkillCategory === 'backend' && col >= 8 && row < 8) {
          isHighlighted = true;
          targetColor = colorBackend;
        } else if (hoveredSkillCategory === 'database' && col < 8 && row >= 8) {
          isHighlighted = true;
          targetColor = colorDatabase;
        } else if (hoveredSkillCategory === 'cloud' && col >= 8 && row >= 8) {
          isHighlighted = true;
          targetColor = colorCloud;
        }
      }

      // Smoothly transition highlight intensity
      grid.intensity[i] = THREE.MathUtils.lerp(grid.intensity[i], isHighlighted ? 1.0 : 0.0, dt * 7.5);

      // 3. Pointer displacement simulation
      tempPosition.set(grid.pos[idx], grid.pos[idx + 1], grid.pos[idx + 2]);
      direction.copy(tempPosition).sub(mouse3D);
      direction.z = 0;
      const dist = direction.length();
      const repelRadius = 1.35;

      if (dist < repelRadius && mouseRef.current.x !== 999) {
        const force = (1.0 - dist / repelRadius) * 2.6;
        direction.normalize().multiplyScalar(force * dt * 4.5);
        grid.vel[idx] += direction.x;
        grid.vel[idx + 1] += direction.y;
      }

      // Hookean spring restoring acceleration
      grid.vel[idx] += (anchorX - tempPosition.x) * 2.4 * dt;
      grid.vel[idx + 1] += (anchorY - tempPosition.y) * 2.4 * dt;
      grid.vel[idx + 2] += (anchorz - tempPosition.z) * 2.4 * dt;

      // Friction damping
      grid.vel[idx] *= 0.86;
      grid.vel[idx + 1] *= 0.86;
      grid.vel[idx + 2] *= 0.86;

      // Update positions
      grid.pos[idx] += grid.vel[idx] * dt * 60;
      grid.pos[idx + 1] += grid.vel[idx + 1] * dt * 60;
      grid.pos[idx + 2] += grid.vel[idx + 2] * dt * 60;

      // Node size scaling (highlights make nodes larger)
      const baseNodeSize = 0.024;
      const pulse = isHighlighted ? Math.sin(time * 8) * 0.006 : 0;
      const currentScale = baseNodeSize + grid.intensity[i] * 0.026 + pulse;
      tempScale.set(currentScale, currentScale, currentScale);

      // Compose instance transformations
      tempPosition.set(grid.pos[idx], grid.pos[idx + 1], grid.pos[idx + 2]);
      tempMatrix.compose(tempPosition, new THREE.Quaternion().setFromEuler(tempRotation), tempScale);
      instancedMeshRef.current?.setMatrixAt(i, tempMatrix);

      // Set node instance color
      tempColor.copy(colorDefault).lerp(targetColor, grid.intensity[i]);
      instancedMeshRef.current?.setColorAt(i, tempColor);
    }

    if (instancedMeshRef.current) {
      instancedMeshRef.current.instanceMatrix.needsUpdate = true;
      if (instancedMeshRef.current.instanceColor) {
        instancedMeshRef.current.instanceColor.needsUpdate = true;
      }
    }

    // Connect node links dynamically with fading gradient lines
    let linePtr = 0;
    let colorPtr = 0;

    const fillVertexData = (i1: number, i2: number) => {
      // Vertex positions
      linePositions[linePtr++] = grid.pos[i1 * 3];
      linePositions[linePtr++] = grid.pos[i1 * 3 + 1];
      linePositions[linePtr++] = grid.pos[i1 * 3 + 2];

      linePositions[linePtr++] = grid.pos[i2 * 3];
      linePositions[linePtr++] = grid.pos[i2 * 3 + 1];
      linePositions[linePtr++] = grid.pos[i2 * 3 + 2];

      // Get deforming colors for gradient transitions
      let c1 = colorDefault;
      let c2 = colorDefault;

      if (hoveredProjectId) {
        if (hoveredProjectId === 'proj-oap') {
          if (i1 < 128) c1 = colorOAP;
          if (i2 < 128) c2 = colorOAP;
        } else if (hoveredProjectId === 'proj-mevakart') {
          if (i1 >= 128) c1 = colorMevakart;
          if (i2 >= 128) c2 = colorMevakart;
        }
      } else if (hoveredSkillCategory) {
        const col1 = i1 % cols;
        const row1 = Math.floor(i1 / cols);
        const col2 = i2 % cols;
        const row2 = Math.floor(i2 / cols);

        if (hoveredSkillCategory === 'frontend') {
          if (col1 < 8 && row1 < 8) c1 = colorFrontend;
          if (col2 < 8 && row2 < 8) c2 = colorFrontend;
        } else if (hoveredSkillCategory === 'backend') {
          if (col1 >= 8 && row1 < 8) c1 = colorBackend;
          if (col2 >= 8 && row2 < 8) c2 = colorBackend;
        } else if (hoveredSkillCategory === 'database') {
          if (col1 < 8 && row1 >= 8) c1 = colorDatabase;
          if (col2 < 8 && row2 >= 8) c2 = colorDatabase;
        } else if (hoveredSkillCategory === 'cloud') {
          if (col1 >= 8 && row1 >= 8) c1 = colorCloud;
          if (col2 >= 8 && row2 >= 8) c2 = colorCloud;
        }
      }

      // Smoothly blend vertex colors using current intensity
      tempColor.copy(colorDefault).lerp(c1, grid.intensity[i1]);
      lineColors[colorPtr++] = tempColor.r;
      lineColors[colorPtr++] = tempColor.g;
      lineColors[colorPtr++] = tempColor.b;

      tempColor.copy(colorDefault).lerp(c2, grid.intensity[i2]);
      lineColors[colorPtr++] = tempColor.r;
      lineColors[colorPtr++] = tempColor.g;
      lineColors[colorPtr++] = tempColor.b;
    };

    // Horizontal links
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const i1 = r * cols + c;
        const i2 = r * cols + (c + 1);
        fillVertexData(i1, i2);
      }
    }

    // Vertical links
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows - 1; r++) {
        const i1 = r * cols + c;
        const i2 = (r + 1) * cols + c;
        fillVertexData(i1, i2);
      }
    }

    if (linesRef.current) {
      linesRef.current.geometry.attributes.position.needsUpdate = true;
      if (linesRef.current.geometry.attributes.color) {
        linesRef.current.geometry.attributes.color.needsUpdate = true;
      }
    }
  });

  return (
    <group>
      {/* Structural Deforming Grid Lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            count={lineSegmentsCount * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
            count={lineSegmentsCount * 2}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Structured Intersection Dots */}
      <instancedMesh ref={instancedMeshRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 7, 7]} />
        <meshBasicMaterial transparent opacity={0.68} />
      </instancedMesh>
    </group>
  );
};

// Main Canvas container
export const InteractiveBackplane: React.FC = () => {
  const mouseRef = useRef({ x: 999, y: 999 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Full viewport coordinate mapping to normal WebGL coordinates [-1, 1]
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.x = x;
      mouseRef.current.y = y;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = 999;
      mouseRef.current.y = 999;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#09090b] -z-10 pointer-events-none overflow-hidden select-none">
      {/* Vignette dark overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.03)_0%,transparent_75%)] pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-transparent to-[#09090b] pointer-events-none z-10" />
      
      <div className="w-full h-full pointer-events-none select-none">
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: false,
            depth: true,
            stencil: false,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.65} />
          <Suspense fallback={null}>
            <GridBackplaneMesh mouseRef={mouseRef} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
};

export default InteractiveBackplane;
