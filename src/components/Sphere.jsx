import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
function Sphere() {
  const sphereRef = useRef(null);

  useEffect(() => {
    const container = sphereRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );

    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(container.clientWidth, container.clientHeight);

    container.appendChild(renderer.domElement);

    // Sphere
    const geometry = new THREE.SphereGeometry(1, 32, 16);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffff00,
      wireframe: true,
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    const controls = new OrbitControls(camera, renderer.domElement);
    // camera.position.set(0, 20, 100);
    controls.update();

    function animate() {
      sphere.rotation.x += 0.01;
      sphere.rotation.y += 0.01;
      sphere.rotation.z += 0.01;

      controls.update();
      renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);

    return () => {
      renderer.setAnimationLoop(null);
      renderer.dispose();

      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={sphereRef} style={{ width: "100vw", height: "100vh" }} />;
}

export default Sphere;
