import { useEffect, useRef } from "react";
import * as THREE from "three";

const SCROLL_HEIGHT = "400vh";

function BottlePour() {
  const mountRef = useRef(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const container = mountRef.current;
    const W = container.clientWidth;
    const H = container.clientHeight;

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(W, H);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // --- Scene & Camera ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.set(0, 0, 6);

    // --- Lighting ---
    scene.add(new THREE.AmbientLight(0xffffff, 1));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);
    const fillLight = new THREE.DirectionalLight(0xffffff, 5);
    fillLight.position.set(-5, 0, -5);
    scene.add(fillLight);

    // --- Bottle Group ---
    const bottleGroup = new THREE.Group();
    scene.add(bottleGroup);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x88ccaa,
      transparent: true,
      opacity: 0.45,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.6,
      side: THREE.DoubleSide,
    });

    // Body
    const bodyGeo = new THREE.CylinderGeometry(0.35, 0.4, 1.8, 32);
    bottleGroup.add(new THREE.Mesh(bodyGeo, glassMat));

    // Neck
    const neckGeo = new THREE.CylinderGeometry(0.12, 0.3, 0.6, 32);
    const neck = new THREE.Mesh(neckGeo, glassMat);
    neck.position.y = 1.2;
    bottleGroup.add(neck);

    // Mouth
    const mouthGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.2, 32);
    const mouth = new THREE.Mesh(mouthGeo, glassMat);
    mouth.position.y = 1.6;
    bottleGroup.add(mouth);
    bottleGroup.position.set(0.5, 0.5, 0);

    // --- Scroll ---
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener("scroll", onScroll);

    // --- Animation Loop ---
    function animate() {
      const t = scrollRef.current;

      // 1. Tilt bottle as you scroll
      const tiltAngle = t * (Math.PI * 0.75);
      bottleGroup.rotation.z = tiltAngle;

      renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      window.removeEventListener("scroll", onScroll);
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <>
      <div style={{ height: SCROLL_HEIGHT }} />
      <div
        ref={mountRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
      />
    </>
  );
}

export default BottlePour;
