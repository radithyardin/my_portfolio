import "./index.css";
import { useEffect, useRef } from "react";

import Cursor from "./components/Cursor";
import VideoBackground from "./components/VideoBackground";
import NoiseOverlay from "./components/NoiseOverlay";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HeroParallax from "./components/HeroParallax";
import ScrollProgress from "./components/ScrollProgress";
import LanyardSection from "./components/LanyardSection";

import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Hobbies from "./sections/Hobbies";
import Contact from "./sections/Contact";
import ChatRoom from "./sections/ChatRoom";
import Footer from "./sections/Footer";

const VIDEO_SRC = "/bg-video.mp4";
// Frame pertama video, tampil instan sebelum video selesai dimuat
const VIDEO_POSTER = "/bg-poster.jpg";

export default function App() {
  const heroFixedRef = useRef(null);
  const heroLayerRef = useRef(null);

  // Perbaikan Scroll Restoration
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    
    // Pastikan scroll ke 0 saat refresh
    window.scrollTo(0, 0);
  }, []);

  // Efek hero saat scroll. Style diubah langsung lewat ref (bukan state),
  // jadi React tidak me-render ulang seluruh halaman di setiap scroll,
  // dan update dibatasi 1x per frame dengan requestAnimationFrame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const layer = heroLayerRef.current;
      const fixed = heroFixedRef.current;
      if (!layer || !fixed) return;
      if (y > window.innerHeight * 1.5) {
        // Hero sudah tertutup konten: sembunyikan supaya tidak ikut di-paint.
        fixed.style.visibility = "hidden";
        return;
      }
      fixed.style.visibility = "visible";
      fixed.style.pointerEvents = y > 500 ? "none" : "auto";
      layer.style.transform = `scale(${1 - y * 0.0001})`;
      layer.style.opacity = String(Math.max(1 - y / 1000, 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Cursor />
      <NoiseOverlay />
      <Navbar />
      <ScrollProgress />

      <main style={{ background: "#0a0908", minHeight: "200vh" }}>
        {/* 
            SECTION 1: HERO (BACK LAYER)
            Kita gunakan fixed agar dia tetap diam di layar saat discroll, 
            tapi kita beri zIndex rendah agar tertutup oleh Konten Utama saat discroll ke atas.
        */}
        <div
          ref={heroFixedRef}
          style={{
            height: "100vh",
            width: "100%",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1, // Di bawah konten utama
            overflow: "hidden",
          }}
        >
          {/* blur() layar penuh di atas video dihapus: efek ini yang paling bikin lag */}
          <div
            ref={heroLayerRef}
            style={{
              height: "100vh",
              willChange: "transform, opacity",
            }}
          >
            <VideoBackground src={VIDEO_SRC} poster={VIDEO_POSTER} />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.3)",
                zIndex: 1,
              }}
            />
            <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>
              <HeroParallax>
                <Hero />
              </HeroParallax>
            </div>
          </div>
        </div>

        {/* 
            SECTION 2: KONTEN UTAMA (FRONT LAYER)
            Gunakan position: relative dan z-index lebih tinggi. 
        */}
        <div
          style={{
            position: "relative",
            zIndex: 5, // Lebih tinggi dari Hero
            marginTop: "100vh", // Memberi ruang agar Hero terlihat di awal
            background: "#0a0908",
            boxShadow: "0 -20px 100px rgba(0,0,0,1)", // Efek bayangan saat menutupi Hero
          }}
        >
          {/* Lanyard dan Section lainnya */}
          <div style={{ paddingTop: "20px" }}>
            <LanyardSection />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Hobbies />
            <Contact />
            <ChatRoom />
            <Footer />
          </div>
        </div>
      </main>
    </>
  );
}