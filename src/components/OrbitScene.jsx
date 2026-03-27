import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export default function OrbitScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      mount.offsetWidth / mount.offsetHeight,
      0.1,
      1000,
    );
    //used for positioning the cube
    camera.position.z = 5;
    // camera.position.y = -2;
    // camera.position.x = -2;

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(mount.offsetWidth, mount.offsetHeight);
    renderer.setAnimationLoop(animate);
    mount.appendChild(renderer.domElement);

    // Cube
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({
      color: "orange",
      wireframe: true,
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    //this is for responsive
    mount.addEventListener("resize", () => {
      renderer.setSize(mount.offsetwidth, mount.offsetHeight);
      camera.aspect = mount.offsetWidth / mount.offsetHeight;
      camera.updateProjectionMatrix();
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotate = 5.5;
    controls.update();
    // let clock = new THREE.Clock();
    // Animate
    function animate() {
      // const win = window.requestAnimationFrame(animate);
      // console.log(win);
      //   cube.rotation.x = clock.getElapsedTime();
      // cube.rotation.y = clock.getElapsedTime();
      // cube.rotation.z = clock.getElapsedTime();
      // cube.rotation.x += 0.01;
      // cube.rotation.y += 0.01;
      // cube.rotation.z += 0.01;
      controls.update();
      renderer.render(scene, camera);
    }

    // Resize
    const handleResize = () => {
      camera.aspect = mount.offsetWidth / mount.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.offsetWidth, mount.offsetHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100vw", height: "100vh" }} />;
}
