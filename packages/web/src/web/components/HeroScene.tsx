import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function createTree(scene: THREE.Scene): THREE.Group {
  const tree = new THREE.Group();

  // Trunk
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 3.5, 10);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x5c3d1e,
    roughness: 0.95,
    metalness: 0.0,
  });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 1.75;
  trunk.castShadow = true;
  tree.add(trunk);

  // Main branches
  const branchMat = new THREE.MeshStandardMaterial({ color: 0x4a3020, roughness: 0.9 });
  const branches: THREE.Mesh[] = [];
  const branchData = [
    { len: 1.8, rx: -0.4, ry: 0.5, y: 2.8, x: 0.3 },
    { len: 2.0, rx: 0.3, ry: -1.0, y: 3.2, x: -0.4 },
    { len: 1.6, rx: -0.2, ry: 2.0, y: 3.6, x: 0.2 },
    { len: 1.4, rx: 0.4, ry: 3.5, y: 3.0, x: -0.2 },
  ];
  branchData.forEach((b) => {
    const geo = new THREE.CylinderGeometry(0.04, 0.09, b.len, 6);
    const mesh = new THREE.Mesh(geo, branchMat);
    mesh.position.set(b.x, b.y, 0);
    mesh.rotation.set(b.rx, b.ry, 0.3);
    mesh.castShadow = true;
    branches.push(mesh);
    tree.add(mesh);
  });

  // Foliage clusters
  const foliageMat = new THREE.MeshStandardMaterial({
    color: 0x1e5c2e,
    roughness: 0.8,
    metalness: 0.0,
    transparent: true,
    opacity: 0.95,
  });
  const foliagePositions = [
    [0, 4.5, 0, 2.2],
    [0.8, 4.0, 0.5, 1.5],
    [-0.9, 3.8, -0.3, 1.4],
    [0.3, 5.2, -0.4, 1.6],
    [-0.4, 4.8, 0.6, 1.3],
    [1.2, 3.5, 0.2, 1.1],
    [-1.1, 3.6, 0.4, 1.0],
  ];
  foliagePositions.forEach(([x, y, z, r]) => {
    const geo = new THREE.IcosahedronGeometry(r, 2);
    const mesh = new THREE.Mesh(geo, foliageMat.clone());
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    tree.add(mesh);
  });

  // Ground
  const groundGeo = new THREE.CircleGeometry(8, 32);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x1a3d22, roughness: 1.0 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  tree.add(ground);

  // Stump area (initially hidden)
  const stumpGeo = new THREE.CylinderGeometry(0.3, 0.35, 0.3, 10);
  const stumpMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
  const stump = new THREE.Mesh(stumpGeo, stumpMat);
  stump.position.set(2.5, 0.15, 0.5);
  stump.visible = false;
  stump.name = "stump";
  tree.add(stump);

  // Log pile (initially hidden)
  const logMat = new THREE.MeshStandardMaterial({ color: 0x7a4f2d, roughness: 0.85 });
  for (let i = 0; i < 5; i++) {
    const logGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.6, 8);
    const log = new THREE.Mesh(logGeo, logMat);
    log.position.set(
      -2.5 + (i % 3) * 0.35,
      0.08 + Math.floor(i / 3) * 0.26,
      0.5 + (i % 2) * 0.2
    );
    log.rotation.set(0, 0, Math.PI / 2 + (Math.random() - 0.5) * 0.3);
    log.visible = false;
    log.name = `log_${i}`;
    tree.add(log);
  }

  return tree;
}

function createParticles(scene: THREE.Scene) {
  // Sawdust particles
  const particleCount = 120;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 6;
    positions[i * 3 + 1] = Math.random() * 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xd4a853,
    size: 0.05,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(geo, mat);
  particles.name = "sawdust";
  scene.add(particles);
  return particles;
}

// Service marker sprite
function createMarker(scene: THREE.Group, x: number, y: number, z: number, color: number) {
  const geo = new THREE.SphereGeometry(0.12, 8, 8);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.6,
    roughness: 0.3,
  });
  const marker = new THREE.Mesh(geo, mat);
  marker.position.set(x, y, z);
  scene.add(marker);
  return marker;
}

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    if (!mountRef.current) return;
    const el = mountRef.current;
    const W = el.clientWidth;
    const H = el.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08160b, 0.07);

    // Camera
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 3.5, 9);
    camera.lookAt(0, 2.5, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    el.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambient = new THREE.AmbientLight(0x0d2012, 0.8);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffd700, 1.4);
    sun.position.set(5, 10, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    scene.add(sun);

    const rimLight = new THREE.DirectionalLight(0x2d6a3f, 0.6);
    rimLight.position.set(-5, 5, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xd4a853, 0.5, 20);
    fillLight.position.set(0, 1, 6);
    scene.add(fillLight);

    // Tree
    const treeGroup = createTree(scene);
    treeGroup.position.set(0, 0, 0);
    scene.add(treeGroup);

    // Particles
    const particles = createParticles(scene);

    // Service markers
    const markers = [
      createMarker(treeGroup, 0.8, 4.2, 0.5, 0xd4a853),
      createMarker(treeGroup, -0.9, 3.9, -0.3, 0xd4a853),
      createMarker(treeGroup, 0.3, 5.3, -0.4, 0xd4a853),
    ];

    // GSAP scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        pin: false,
      },
    });

    // Rotate camera around tree on scroll
    tl.to(camera.position, { x: -3, z: 8, y: 3, duration: 1 }, 0)
      .to(camera.position, { x: -4, z: 6, y: 2, duration: 1 }, 1);

    // Reveal stump on scroll
    tl.to(
      {},
      {
        duration: 0.1,
        onComplete: () => {
          const stump = treeGroup.getObjectByName("stump");
          if (stump) stump.visible = true;
        },
        onReverseComplete: () => {
          const stump = treeGroup.getObjectByName("stump");
          if (stump) stump.visible = false;
        },
      },
      0.8
    );

    // Reveal logs
    for (let i = 0; i < 5; i++) {
      tl.to(
        {},
        {
          duration: 0.1,
          onComplete: () => {
            const log = treeGroup.getObjectByName(`log_${i}`);
            if (log) log.visible = true;
          },
          onReverseComplete: () => {
            const log = treeGroup.getObjectByName(`log_${i}`);
            if (log) log.visible = false;
          },
        },
        1.0 + i * 0.1
      );
    }

    // Pulse markers
    markers.forEach((m, i) => {
      gsap.to(m.scale, {
        x: 1.6, y: 1.6, z: 1.6,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        delay: i * 0.3,
        ease: "sine.inOut",
      });
    });

    // Particle animation
    const pos = particles.geometry.attributes.position;
    const particleVels = Array.from({ length: pos.count }, () => ({
      vx: (Math.random() - 0.5) * 0.005,
      vy: Math.random() * 0.008 + 0.003,
      vz: (Math.random() - 0.5) * 0.004,
    }));

    // Resize
    const onResize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Render loop
    let t = 0;
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      t += 0.01;

      // Gentle sway
      treeGroup.rotation.z = Math.sin(t * 0.3) * 0.012;
      treeGroup.rotation.x = Math.sin(t * 0.2) * 0.006;

      // Camera look
      camera.lookAt(0, 2.5, 0);

      // Float fill light
      fillLight.intensity = 0.4 + Math.sin(t * 0.7) * 0.1;

      // Animate particles
      for (let i = 0; i < pos.count; i++) {
        pos.array[i * 3] += particleVels[i].vx;
        pos.array[i * 3 + 1] += particleVels[i].vy;
        pos.array[i * 3 + 2] += particleVels[i].vz;
        if (pos.array[i * 3 + 1] > 6) {
          pos.array[i * 3 + 1] = 0;
          pos.array[i * 3] = (Math.random() - 0.5) * 6;
          pos.array[i * 3 + 2] = (Math.random() - 0.5) * 4;
        }
      }
      pos.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}
