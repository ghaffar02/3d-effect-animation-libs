"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three"; // Required for Vanta
import NET from "vanta/dist/vanta.net.min";
import Image from "next/image";

export default function Home() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      const effect = NET({
        el: vantaRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0xff0080,
        backgroundColor: 0x000000,
      });
      setVantaEffect(effect);
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div ref={vantaRef} style={{ width: "100vw", height: "100vh" }}>
      <h1 style={{ color: "#fff", position: "relative", zIndex: 1 }}>
        Home page
      </h1>
    </div>
  );
}
