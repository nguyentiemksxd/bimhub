import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  RotateCcw,
  Box,
  Layers,
  Eye,
  Maximize2,
  Minimize2,
  Camera,
  Scissors,
  Sun,
  Grid,
} from 'lucide-react';
import { RevitItem } from '../types';

interface Bim3DViewerProps {
  item: RevitItem;
}

export const Bim3DViewer: React.FC<Bim3DViewerProps> = ({ item }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);

  // Viewer Controls State
  const [wireframe, setWireframe] = useState(false);
  const [isExploded, setIsExploded] = useState(false);
  const [showDimensions, setShowDimensions] = useState(true);
  const [bgMode, setBgMode] = useState<'blueprint' | 'dark' | 'light'>('blueprint');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState<'3d' | '2d' | 'parameters'>('3d');

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 450;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Background setup
    updateSceneBackground(scene, bgMode);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(4, 3, 5);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);

    // 4. Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.1; // allow slightly below horizon
    controlsRef.current = controls;

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(10, 20, 15);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x93c5fd, 0.5);
    dirLight2.position.set(-10, 10, -10);
    scene.add(dirLight2);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(10, 20, 0x3b82f6, 0x1e3a8a);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // 6. Build Revit 3D Geometry Group
    const objectGroup = buildRevitGeometry(item, wireframe, isExploded);
    groupRef.current = objectGroup;
    scene.add(objectGroup);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Resize Observer
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight || 450;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(containerRef.current);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      renderer.dispose();
    };
  }, [item]);

  // Update Wireframe & Explode States dynamically
  useEffect(() => {
    if (!sceneRef.current || !item) return;

    if (groupRef.current) {
      sceneRef.current.remove(groupRef.current);
    }

    const newGroup = buildRevitGeometry(item, wireframe, isExploded);
    groupRef.current = newGroup;
    sceneRef.current.add(newGroup);
  }, [wireframe, isExploded, item]);

  // Background style update
  useEffect(() => {
    if (sceneRef.current) {
      updateSceneBackground(sceneRef.current, bgMode);
    }
  }, [bgMode]);

  const updateSceneBackground = (scene: THREE.Scene, mode: 'blueprint' | 'dark' | 'light') => {
    if (mode === 'blueprint') {
      scene.background = new THREE.Color(0xF9F8F5); // Warm Editorial Paper tone
    } else if (mode === 'dark') {
      scene.background = new THREE.Color(0x141414); // Ink Black
    } else {
      scene.background = new THREE.Color(0xffffff); // White
    }
  };

  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(4, 3, 5);
      controlsRef.current.target.set(0, 0.8, 0);
      controlsRef.current.update();
    }
  };

  const handleTakeSnapshot = () => {
    if (!rendererRef.current) return;
    const dataUrl = rendererRef.current.domElement.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `BIMHub_3D_${item.title.replace(/\s+/g, '_')}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className={`relative flex flex-col bg-white overflow-hidden border border-[#E0DED7] ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : 'w-full'}`}>
      {/* 3D Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-[#F9F8F5] border-b border-[#E0DED7] text-[#141414] z-10 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-[#141414] text-white text-[10px] uppercase tracking-[0.2em] font-bold">
            <Box className="w-3.5 h-3.5" />
            <span>3D Orbit</span>
          </div>
          <span className="text-xs text-[#8A8A85] font-mono hidden sm:inline">{item.dimensionsSummary}</span>
        </div>

        {/* View Controls Group */}
        <div className="flex items-center space-x-1 sm:space-x-2 text-xs">
          {/* Wireframe toggle */}
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-2.5 py-1.5 font-semibold uppercase tracking-[0.15em] text-[10px] flex items-center space-x-1 transition border ${
              wireframe
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-white text-[#141414] border-[#E0DED7] hover:bg-[#F4F4F2]'
            }`}
            title="Bật/Tắt Khung dây 3D (Wireframe)"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Khung Dây</span>
          </button>

          {/* Explode View Toggle */}
          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`px-2.5 py-1.5 font-semibold uppercase tracking-[0.15em] text-[10px] flex items-center space-x-1 transition border ${
              isExploded
                ? 'bg-[#141414] text-white border-[#141414]'
                : 'bg-white text-[#141414] border-[#E0DED7] hover:bg-[#F4F4F2]'
            }`}
            title="Tách lớp linh kiện Family (Explode View)"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Tách Lớp</span>
          </button>

          {/* Background selector */}
          <div className="flex bg-white p-0.5 border border-[#E0DED7]">
            <button
              onClick={() => setBgMode('blueprint')}
              className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider transition ${bgMode === 'blueprint' ? 'bg-[#141414] text-white' : 'text-[#8A8A85] hover:text-[#141414]'}`}
            >
              Giấy Warm
            </button>
            <button
              onClick={() => setBgMode('dark')}
              className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider transition ${bgMode === 'dark' ? 'bg-[#141414] text-white' : 'text-[#8A8A85] hover:text-[#141414]'}`}
            >
              Tối Ink
            </button>
            <button
              onClick={() => setBgMode('light')}
              className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider transition ${bgMode === 'light' ? 'bg-[#141414] text-white' : 'text-[#8A8A85] hover:text-[#141414]'}`}
            >
              Trắng
            </button>
          </div>

          {/* Reset Camera */}
          <button
            onClick={handleResetCamera}
            className="p-1.5 bg-white border border-[#E0DED7] text-[#141414] hover:bg-[#F4F4F2] transition"
            title="Đặt lại góc nhìn góc 3D chuẩn"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Snapshot */}
          <button
            onClick={handleTakeSnapshot}
            className="p-1.5 bg-white border border-[#E0DED7] text-[#141414] hover:bg-[#F4F4F2] transition"
            title="Chụp ảnh màn hình 3D"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>

          {/* Fullscreen */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 bg-white border border-[#E0DED7] text-[#141414] hover:bg-[#F4F4F2] transition"
            title="Toàn màn hình"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* 3D Canvas Canvas Area */}
      <div
        ref={containerRef}
        className="w-full h-[400px] md:h-[480px] cursor-grab active:cursor-grabbing relative"
      />

      {/* Overlay Compass / Instructions */}
      <div className="absolute bottom-3 left-3 pointer-events-none bg-white/90 backdrop-blur-md px-3 py-1.5 border border-[#E0DED7] text-[10px] uppercase tracking-wider font-semibold text-[#141414] flex items-center space-x-3">
        <span>🖱️ Click & Kéo: Xoay góc 3D</span>
        <span className="hidden sm:inline">• Cuộn: Phóng to/Thu nhỏ</span>
        <span className="hidden md:inline">• Right Click: Pan</span>
      </div>

      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 border border-[#E0DED7] text-[10px] font-mono text-[#2B5797] font-bold uppercase tracking-wider">
        REVIT ENGINE • {item.lod}
      </div>
    </div>
  );
};

// Helper: Procedural Revit 3D Geometry Builder
function buildRevitGeometry(item: RevitItem, wireframe: boolean, exploded: boolean): THREE.Group {
  const group = new THREE.Group();
  const primaryColor = new THREE.Color(item['3dColor'] || '#3b82f6');

  const mainMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    roughness: 0.3,
    metalness: 0.2,
    wireframe,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.2,
    metalness: 0.5,
    wireframe,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.5,
    roughness: 0.1,
    transmission: 0.9,
    wireframe,
  });

  const explodeOffset = exploded ? 0.6 : 0;

  switch (item.geometryType) {
    case 'door': {
      // Door frame
      const frameGeo = new THREE.BoxGeometry(1.8, 2.4, 0.15);
      const frameMesh = new THREE.Mesh(frameGeo, secondaryMat);
      frameMesh.position.set(0, 1.2, 0);
      group.add(frameMesh);

      // Left Panel
      const panelGeo1 = new THREE.BoxGeometry(0.82, 2.25, 0.06);
      const panel1 = new THREE.Mesh(panelGeo1, mainMat);
      panel1.position.set(-0.42 - explodeOffset, 1.2, 0);
      group.add(panel1);

      // Right Panel
      const panel2 = new THREE.Mesh(panelGeo1, mainMat);
      panel2.position.set(0.42 + explodeOffset, 1.2, 0);
      group.add(panel2);

      // Glass Vision Panels
      const glassGeo = new THREE.BoxGeometry(0.35, 1.2, 0.08);
      const glass1 = new THREE.Mesh(glassGeo, glassMat);
      glass1.position.set(-0.42 - explodeOffset, 1.4, 0);
      group.add(glass1);

      const glass2 = new THREE.Mesh(glassGeo, glassMat);
      glass2.position.set(0.42 + explodeOffset, 1.4, 0);
      group.add(glass2);
      break;
    }

    case 'pump': {
      // Base frame
      const baseGeo = new THREE.BoxGeometry(2.6, 0.2, 1.4);
      const baseMesh = new THREE.Mesh(baseGeo, secondaryMat);
      baseMesh.position.set(0, 0.1, 0);
      group.add(baseMesh);

      // Main Red Pump Body Cylinder
      const pumpGeo = new THREE.CylinderGeometry(0.5, 0.5, 1.2, 32);
      const pumpMesh = new THREE.Mesh(pumpGeo, mainMat);
      pumpMesh.rotation.z = Math.PI / 2;
      pumpMesh.position.set(-0.5 - explodeOffset, 0.7, 0);
      group.add(pumpMesh);

      // Electric Motor Body
      const motorGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.1, 32);
      const motorMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, wireframe });
      const motorMesh = new THREE.Mesh(motorGeo, motorMat);
      motorMesh.rotation.z = Math.PI / 2;
      motorMesh.position.set(0.6 + explodeOffset, 0.7, 0);
      group.add(motorMesh);

      // Pipes Flanges
      const pipeGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.8, 16);
      const pipe1 = new THREE.Mesh(pipeGeo, secondaryMat);
      pipe1.position.set(-0.5, 1.3 + explodeOffset, 0);
      group.add(pipe1);
      break;
    }

    case 'fcu': {
      // Cassette unit casing
      const caseGeo = new THREE.BoxGeometry(1.6, 0.5, 1.6);
      const caseMesh = new THREE.Mesh(caseGeo, secondaryMat);
      caseMesh.position.set(0, 2.0, 0);
      group.add(caseMesh);

      // Bottom Grille Faceplate
      const grilleGeo = new THREE.BoxGeometry(1.8, 0.05, 1.8);
      const grilleMesh = new THREE.Mesh(grilleGeo, mainMat);
      grilleMesh.position.set(0, 1.7 - explodeOffset, 0);
      group.add(grilleMesh);

      // Louvers Air Flow Output
      const louverGeo = new THREE.BoxGeometry(1.4, 0.02, 0.2);
      const louverMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, wireframe });
      const louver = new THREE.Mesh(louverGeo, louverMat);
      louver.position.set(0, 1.65 - explodeOffset, 0.6);
      group.add(louver);
      break;
    }

    case 'chair': {
      // Sofa L-Shape Seat
      const seatMainGeo = new THREE.BoxGeometry(2.4, 0.4, 0.9);
      const seatMain = new THREE.Mesh(seatMainGeo, mainMat);
      seatMain.position.set(0, 0.4, 0);
      group.add(seatMain);

      const seatLGeo = new THREE.BoxGeometry(0.9, 0.4, 1.2);
      const seatL = new THREE.Mesh(seatLGeo, mainMat);
      seatL.position.set(0.75, 0.4, 0.95 + explodeOffset);
      group.add(seatL);

      // Backrest
      const backGeo = new THREE.BoxGeometry(2.4, 0.5, 0.25);
      const backMesh = new THREE.Mesh(backGeo, mainMat);
      backMesh.position.set(0, 0.85, -0.32 - explodeOffset);
      group.add(backMesh);
      break;
    }

    case 'column': {
      // Concrete Structural Column
      const colGeo = new THREE.BoxGeometry(0.8, 3.2, 0.8);
      const colMesh = new THREE.Mesh(colGeo, mainMat);
      colMesh.position.set(0, 1.6, 0);
      group.add(colMesh);

      // Top Beam Segment
      const beamGeo = new THREE.BoxGeometry(3.0, 0.6, 0.8);
      const beamMesh = new THREE.Mesh(beamGeo, secondaryMat);
      beamMesh.position.set(0, 3.2 + explodeOffset, 0);
      group.add(beamMesh);
      break;
    }

    case 'building': {
      // 3D Building Floor Slab & Pillars
      for (let floor = 0; floor < 3; floor++) {
        const slabGeo = new THREE.BoxGeometry(3.2, 0.15, 2.4);
        const slab = new THREE.Mesh(slabGeo, secondaryMat);
        slab.position.set(0, floor * 1.2, 0);
        group.add(slab);

        // Glass Curtain Wall
        const wallGeo = new THREE.BoxGeometry(3.1, 1.0, 2.3);
        const wall = new THREE.Mesh(wallGeo, glassMat);
        wall.position.set(0, floor * 1.2 + 0.6, 0);
        group.add(wall);
      }
      break;
    }

    case 'transformer': {
      // Electrical Switchboard Panel
      const panelGeo = new THREE.BoxGeometry(2.2, 2.0, 0.9);
      const panelMesh = new THREE.Mesh(panelGeo, mainMat);
      panelMesh.position.set(0, 1.0, 0);
      group.add(panelMesh);

      // Meters & Breakers
      for (let i = -0.6; i <= 0.6; i += 0.6) {
        const meterGeo = new THREE.BoxGeometry(0.35, 0.35, 0.1);
        const meterMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, wireframe });
        const meter = new THREE.Mesh(meterGeo, meterMat);
        meter.position.set(i, 1.5, 0.48 + explodeOffset);
        group.add(meter);
      }
      break;
    }

    default: {
      // Generic Revit Box Object
      const boxGeo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
      const boxMesh = new THREE.Mesh(boxGeo, mainMat);
      boxMesh.position.set(0, 0.9, 0);
      group.add(boxMesh);
      break;
    }
  }

  return group;
}
