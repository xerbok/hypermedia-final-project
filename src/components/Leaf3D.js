import { useEffect, useRef } from "react";
import * as THREE from "three";
import leafImg from "../assets/images/leaf.png";
import "./Leaf3D.css";

export default function Leaf3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(-2, 2, 1.2, -1.2, 0.1, 10);
    camera.position.z = 5;

    const texture = new THREE.TextureLoader().load(leafImg);

    const size = 1.4;
    const geometry = new THREE.PlaneGeometry(size, size);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const card = new THREE.Mesh(geometry, material);
    scene.add(card);

    const margin = 0.25;
    const half = size / 2;
    const minX = camera.left + half + margin;
    const maxX = camera.right - half - margin;

    let dir = 1;                     
    const speed = 0.005;                  

    const resize = () => {
      renderer.setSize(mount.clientWidth, mount.clientHeight, false);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);

      card.position.x += speed * dir;
      if (card.position.x >= maxX) dir = -1;
      if (card.position.x <= minX) dir = 1;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      renderer.domElement?.parentNode?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="threeStage" />;
}
