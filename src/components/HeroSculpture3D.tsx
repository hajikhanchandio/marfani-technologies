import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useAccentTheme} from '../context/ThemeContext';
import {BrandMark} from './BrandMark';

function createLeftWingShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-1.42, -1.22);
  s.lineTo(-0.84, -1.22);
  s.lineTo(-0.46, 1.24);
  s.lineTo(-1.04, 1.24);
  s.closePath();
  return s;
}

function createRightWingShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0.84, -1.22);
  s.lineTo(1.42, -1.22);
  s.lineTo(1.04, 1.24);
  s.lineTo(0.46, 1.24);
  s.closePath();
  return s;
}

function createCenterRibbonShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-1.02, 1.24);
  s.lineTo(-0.48, 1.24);
  s.lineTo(0.02, 0.14);
  s.lineTo(0.48, 1.24);
  s.lineTo(1.02, 1.24);
  s.lineTo(0.24, -0.58);
  s.lineTo(-0.24, -0.58);
  s.closePath();
  return s;
}

export function HeroSculpture3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const {theme} = useAccentTheme();
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [prismFinish, setPrismFinish] = useState<'optical' | 'dichroic'>('optical');

  const themeRef = useRef(theme);
  const targetColorsRef = useRef({
    attenuation: new THREE.Color(theme.threeAttenuationHex),
    transmission: new THREE.Color(theme.threeTransmissionHex),
    rim: new THREE.Color(theme.threeRimLightHex),
    fill: new THREE.Color(theme.threeFillLightHex),
  });

  const pointerTargetRef = useRef<{x: number; y: number}>({x: 0.15, y: 0.08});
  const dragOffsetRef = useRef<{x: number; y: number}>({x: 0, y: 0});
  const isDraggingRef = useRef<boolean>(false);
  const pointerDownPosRef = useRef<{x: number; y: number}>({x: 0, y: 0});
  const lastPointerRef = useRef<{x: number; y: number}>({x: 0, y: 0});
  const pulseEnergyRef = useRef<number>(0);
  const clickNudgeRef = useRef<number>(0);
  const finishModeRef = useRef<'optical' | 'dichroic'>('optical');

  useEffect(() => {
    themeRef.current = theme;
    targetColorsRef.current.attenuation.setHex(theme.threeAttenuationHex);
    targetColorsRef.current.transmission.setHex(theme.threeTransmissionHex);
    targetColorsRef.current.rim.setHex(theme.threeRimLightHex);
    targetColorsRef.current.fill.setHex(theme.threeFillLightHex);
    // Gentle theme transition shimmer pulse
    pulseEnergyRef.current = Math.max(pulseEnergyRef.current, 0.55);
  }, [theme]);

  useEffect(() => {
    finishModeRef.current = prismFinish;
  }, [prismFinish]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const initialWidth = mount.clientWidth || 1280;
    const initialHeight = mount.clientHeight || 720;

    const mobileViewport = initialWidth < 768;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, mobileViewport ? 1.35 : 2),
    );
    renderer.setSize(initialWidth, initialHeight, false);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'pan-y';
    mount.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const handleContextRestored = () => {
      setWebglReady(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Multi-source artistic lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf6f2e9, 0x171526, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(themeRef.current.threeKeyLightHex, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(themeRef.current.threeRimLightHex, 2.5);
    rimLight.position.set(-5, 3, -3.5);
    scene.add(rimLight);

    const fillPointLight = new THREE.PointLight(themeRef.current.threeFillLightHex, 4.4, 16, 1.5);
    fillPointLight.position.set(-2.4, -1.6, 3.2);
    scene.add(fillPointLight);

    const cursorLight = new THREE.PointLight(themeRef.current.threeRimLightHex, 4.8, 15, 1.4);
    cursorLight.position.set(2.4, 1.2, 3.8);
    scene.add(cursorLight);

    // Optical glass + iridescent materials
    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6f2e9,
      metalness: 0.05,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.56 : 1.0,
      ior: 1.54,
      thickness: 1.5,
      attenuationDistance: 2.2,
      attenuationColor: new THREE.Color(themeRef.current.threeAttenuationHex),
      iridescence: 1.0,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 520],
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.5,
    });

    const iridescentPrismMat = new THREE.MeshPhysicalMaterial({
      color: themeRef.current.threeTransmissionHex,
      emissive: themeRef.current.threeAttenuationHex,
      emissiveIntensity: 0.08,
      metalness: 0.8,
      roughness: 0.13,
      iridescence: 1.0,
      iridescenceIOR: 1.44,
      iridescenceThicknessRange: [240, 640],
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.65,
    });

    const satelliteGlassMat = new THREE.MeshPhysicalMaterial({
      color: themeRef.current.threeTransmissionHex,
      metalness: 0.16,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.76,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 0.95,
      ior: 1.45,
      thickness: 0.9,
      iridescence: 0.9,
      iridescenceIOR: 1.32,
      clearcoat: 0.9,
    });

    const sculptureAnchor = new THREE.Group();
    scene.add(sculptureAnchor);

    const sculptureGroup = new THREE.Group();
    sculptureAnchor.add(sculptureGroup);

    const extrudeWing = {
      steps: 1,
      depth: 0.44,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.055,
      bevelSegments: 5,
    };

    const extrudeRibbon = {
      steps: 1,
      depth: 0.52,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.05,
      bevelSegments: 5,
    };

    const leftWingGeo = new THREE.ExtrudeGeometry(createLeftWingShape(), extrudeWing);
    leftWingGeo.translate(0, 0, -0.22);
    const leftWing = new THREE.Mesh(leftWingGeo, opticalGlassMat);

    const rightWingGeo = new THREE.ExtrudeGeometry(createRightWingShape(), extrudeWing);
    rightWingGeo.translate(0, 0, -0.22);
    const rightWing = new THREE.Mesh(rightWingGeo, opticalGlassMat);

    const ribbonGeo = new THREE.ExtrudeGeometry(createCenterRibbonShape(), extrudeRibbon);
    ribbonGeo.translate(0, 0, -0.26);
    const centerRibbon = new THREE.Mesh(ribbonGeo, iridescentPrismMat);
    centerRibbon.position.z = 0.14;

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.1, -0.8, -0.55),
      new THREE.Vector3(-0.9, 0.6, -0.35),
      new THREE.Vector3(0.3, -0.45, -0.25),
      new THREE.Vector3(1.85, 0.9, -0.65),
    ]);
    const arcGeo = new THREE.TubeGeometry(curve, 64, 0.055, 16, false);
    const arcMesh = new THREE.Mesh(arcGeo, iridescentPrismMat);

    sculptureGroup.add(leftWing, rightWing, centerRibbon, arcMesh);

    // Floating background depth satellites
    const satellitesGroup = new THREE.Group();
    scene.add(satellitesGroup);

    const sat1Geo = new THREE.IcosahedronGeometry(0.42, 1);
    const sat1 = new THREE.Mesh(sat1Geo, satelliteGlassMat);
    sat1.position.set(-3.1, 1.55, -2.4);

    const sat2Geo = new THREE.OctahedronGeometry(0.34, 0);
    const sat2 = new THREE.Mesh(sat2Geo, iridescentPrismMat);
    sat2.position.set(3.4, -1.45, -2.2);

    const sat3Geo = new THREE.TorusKnotGeometry(0.55, 0.12, 96, 16, 2, 3);
    const sat3 = new THREE.Mesh(sat3Geo, satelliteGlassMat);
    sat3.position.set(-2.7, -1.7, -3.4);

    satellitesGroup.add(sat1, sat2, sat3);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let baseAnchorX = 1.25;
    let baseAnchorY = 0.15;

    const updateAsymmetricalOffset = (width: number) => {
      if (width >= 1024) {
        baseAnchorX = 1.25;
        baseAnchorY = 0.15;
        sculptureGroup.scale.setScalar(1.06);
      } else {
        baseAnchorX = 0;
        baseAnchorY = 0.35;
        sculptureGroup.scale.setScalar(0.84);
      }
      sculptureAnchor.position.set(baseAnchorX, baseAnchorY, 0);
    };
    updateAsymmetricalOffset(initialWidth);

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      pointerDownPosRef.current = {x: e.clientX, y: e.clientY};
      lastPointerRef.current = {x: e.clientX, y: e.clientY};
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerTargetRef.current = {x: nx, y: ny};

      if (isDraggingRef.current) {
        const dx = e.clientX - lastPointerRef.current.x;
        const dy = e.clientY - lastPointerRef.current.y;
        lastPointerRef.current = {x: e.clientX, y: e.clientY};
        dragOffsetRef.current.y += dx * 0.007;
        dragOffsetRef.current.x = THREE.MathUtils.clamp(
          dragOffsetRef.current.x + dy * 0.005,
          -0.48,
          0.48,
        );
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(
        e.clientX - pointerDownPosRef.current.x,
        e.clientY - pointerDownPosRef.current.y,
      );
      isDraggingRef.current = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }

      // Clean click triggers light pulse, kinetic nudge, and optical/dichroic finish toggle
      if (dist < 6) {
        pulseEnergyRef.current = 1.0;
        clickNudgeRef.current += 0.42;
        setPrismFinish((prev) => (prev === 'optical' ? 'dichroic' : 'optical'));
      }
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    let scrollProgress = 0;
    const onScroll = () => {
      scrollProgress = THREE.MathUtils.clamp(
        window.scrollY / Math.max(window.innerHeight, 1),
        0,
        1.6,
      );
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();

    let lastWidth = initialWidth;
    let lastHeight = initialHeight;
    let resizeRafId = 0;
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !mount) return;
      cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        if (disposed || !mount) return;
        const w = mount.clientWidth || 1;
        const h = mount.clientHeight || 1;
        if (w === lastWidth && h === lastHeight) return;
        lastWidth = w;
        lastHeight = h;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        updateAsymmetricalOffset(w);
        renderer.setSize(w, h, false);
      });
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    let inViewport = true;
    let tabVisible = document.visibilityState !== 'hidden';
    const isLoopPaused = () => !inViewport || !tabVisible;

    const resumeLoopIfNeeded = () => {
      if (disposed || mediaQuery.matches || isLoopPaused()) return;
      clock.getDelta();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasPaused = isLoopPaused();
        inViewport = entry.isIntersecting;
        if (wasPaused && !isLoopPaused()) {
          resumeLoopIfNeeded();
        }
      },
      {threshold: 0.02},
    );
    intersectionObserver.observe(mount);

    const onVisibilityChange = () => {
      const wasPaused = isLoopPaused();
      tabVisible = document.visibilityState !== 'hidden';
      if (wasPaused && !isLoopPaused()) {
        resumeLoopIfNeeded();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const reduced = mediaQuery.matches;
      const colorLerpAlpha = 1 - Math.exp(-4.5 * delta);

      // Smoothly transition WebGL materials & lights toward active theme colors
      opticalGlassMat.attenuationColor.lerp(targetColorsRef.current.attenuation, colorLerpAlpha);
      iridescentPrismMat.color.lerp(targetColorsRef.current.transmission, colorLerpAlpha);
      iridescentPrismMat.emissive.lerp(targetColorsRef.current.attenuation, colorLerpAlpha);
      satelliteGlassMat.color.lerp(targetColorsRef.current.transmission, colorLerpAlpha);
      rimLight.color.lerp(targetColorsRef.current.rim, colorLerpAlpha);
      fillPointLight.color.lerp(targetColorsRef.current.fill, colorLerpAlpha);
      cursorLight.color.lerp(targetColorsRef.current.rim, colorLerpAlpha);

      // Smoothly interpolate click pulse & material finish appearance
      pulseEnergyRef.current = THREE.MathUtils.damp(pulseEnergyRef.current, 0, 2.8, delta);
      const targetMetalness = finishModeRef.current === 'dichroic' ? 0.42 : 0.05;
      const targetRoughness = finishModeRef.current === 'dichroic' ? 0.14 : 0.06;
      opticalGlassMat.metalness = THREE.MathUtils.damp(
        opticalGlassMat.metalness,
        targetMetalness,
        4,
        delta,
      );
      opticalGlassMat.roughness = THREE.MathUtils.damp(
        opticalGlassMat.roughness,
        targetRoughness,
        4,
        delta,
      );
      iridescentPrismMat.emissiveIntensity = 0.08 + pulseEnergyRef.current * 0.65;

      // Cursor-reactive lateral parallax
      const targetAnchorX = baseAnchorX + pointerTargetRef.current.x * 0.18;
      const targetAnchorY = baseAnchorY - pointerTargetRef.current.y * 0.14;
      sculptureAnchor.position.x = THREE.MathUtils.damp(
        sculptureAnchor.position.x,
        targetAnchorX,
        4,
        delta,
      );
      sculptureAnchor.position.y = THREE.MathUtils.damp(
        sculptureAnchor.position.y,
        targetAnchorY,
        4,
        delta,
      );

      // Scroll choreography + floating breath + click impulse
      const floatY = reduced ? 0 : Math.sin(elapsed * 0.72) * 0.1;
      const targetY = floatY + scrollProgress * 0.85;
      sculptureGroup.position.y = THREE.MathUtils.damp(
        sculptureGroup.position.y,
        targetY,
        4.5,
        delta,
      );

      // Layer separation along Z on scroll & click pulse
      const targetRibbonZ = 0.14 + scrollProgress * 0.45 + pulseEnergyRef.current * 0.18;
      const targetWingZ = -scrollProgress * 0.18;
      centerRibbon.position.z = THREE.MathUtils.damp(
        centerRibbon.position.z,
        targetRibbonZ,
        4.5,
        delta,
      );
      leftWing.position.z = THREE.MathUtils.damp(leftWing.position.z, targetWingZ, 4.5, delta);
      rightWing.position.z = THREE.MathUtils.damp(rightWing.position.z, targetWingZ, 4.5, delta);

      const ambientYaw = reduced ? -0.22 : -0.24 + Math.sin(elapsed * 0.32) * 0.18;
      const targetRotY =
        ambientYaw +
        pointerTargetRef.current.x * 0.28 +
        dragOffsetRef.current.y +
        clickNudgeRef.current +
        scrollProgress * 0.62;
      const targetRotX =
        0.08 +
        pointerTargetRef.current.y * 0.16 +
        dragOffsetRef.current.x -
        scrollProgress * 0.24;

      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        targetRotY,
        4.2,
        delta,
      );
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        targetRotX,
        4.2,
        delta,
      );

      // Satellites parallax & scroll depth
      satellitesGroup.position.y = THREE.MathUtils.damp(
        satellitesGroup.position.y,
        scrollProgress * 0.4,
        3.5,
        delta,
      );
      if (!reduced) {
        sat1.rotation.x += delta * 0.18;
        sat1.rotation.y += delta * 0.22;
        sat2.rotation.y -= delta * 0.25;
        sat3.rotation.x += delta * 0.12;
        sat3.rotation.z -= delta * 0.14;
      }

      // Dynamic cursor lighting + scroll intensity transition
      cursorLight.position.x = THREE.MathUtils.damp(
        cursorLight.position.x,
        pointerTargetRef.current.x * 4.2 + 1.0,
        5.5,
        delta,
      );
      cursorLight.position.y = THREE.MathUtils.damp(
        cursorLight.position.y,
        -pointerTargetRef.current.y * 3.0 + 0.4,
        5.5,
        delta,
      );
      cursorLight.intensity = 4.8 + pulseEnergyRef.current * 5.2 + scrollProgress * 1.4;

      fillPointLight.position.x = THREE.MathUtils.damp(
        fillPointLight.position.x,
        -pointerTargetRef.current.x * 2.8 - 1.5,
        3.5,
        delta,
      );
      rimLight.intensity = 2.5 + pulseEnergyRef.current * 2.0 + scrollProgress * 0.9;

      renderer.render(scene, camera);

      if (reduced || isLoopPaused()) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(resizeRafId);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D translucent optical glass and iridescent M sculpture — click to pulse light or drag to orbit"
      />
      {!webglReady && (
        <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-28 pointer-events-none">
          <BrandMark className="w-56 h-56 opacity-80" />
        </div>
      )}
    </div>
  );
}

export default HeroSculpture3D;
