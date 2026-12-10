import { useEffect, useRef, useState } from "react";
import createGlobe, { Globe } from "cobe";
import "./styles/ServicesGlobal.css";

interface ServiceItem {
  index: string;
  emoji: string;
  title: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    index: "01",
    emoji: "🌐",
    title: "Product Grade Web Apps",
    description:
      "Scalable apps with Next.js and React, built for real users and production traffic.",
  },
  {
    index: "02",
    emoji: "🤖",
    title: "AI & ML Integration",
    description:
      "Predictive Scikit-Learn pipelines, NLP models, and AI assistants built for real workflows.",
  },
  {
    index: "03",
    emoji: "🗄️",
    title: "Full-Stack & Databases",
    description:
      "Node.js APIs, JWT/OAuth security, and schema optimization for MongoDB and MySQL.",
  },
  {
    index: "04",
    emoji: "⚡",
    title: "Performance Optimization",
    description:
      "Profiling, lazy-loading, caching, and bottleneck fixes for faster UX and lower latency.",
  },
];

const GlobeCanvas = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let globe: Globe | null = null;
    let rafId = 0;
    let phi = 4.1;
    let pointerDownX: number | null = null;
    let pointerDelta = 0;
    let isVisible = false;
    let isInitialized = false;

    const getSize = () => Math.min(container.offsetWidth || 460, 560);

    const initGlobe = () => {
      if (isInitialized) return;
      isInitialized = true;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const size = getSize();

      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: size * dpr,
          height: size * dpr,
          phi,
          theta: 0.22,
          dark: 0,
          diffuse: 1.2,
          mapSamples: 14000,
          mapBrightness: 6,
          mapBaseBrightness: 0.06,
          baseColor: [0.92, 0.94, 0.96],
          markerColor: [0.96, 0.36, 0.16],
          glowColor: [0.95, 0.97, 1],
          markerElevation: 0,
          markerSurface: 1,
          markers: [
            { location: [21.1458, 79.0882], size: 0.08 }, // Nagpur, India
            { location: [19.076, 72.8777], size: 0.06 }, // Mumbai
            { location: [37.7749, -122.4194], size: 0.05 }, // San Francisco
            { location: [51.5072, -0.1276], size: 0.05 }, // London
            { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
            { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
          ],
        });
        setReady(true);
      } catch {
        // Gracefully skip if WebGL context is unavailable
      }
    };

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!globe || !isVisible || document.hidden) return;
      if (pointerDownX === null) {
        phi += 0.004;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const size = getSize();
      globe.update({
        phi: phi + pointerDelta,
        width: size * dpr,
        height: size * dpr,
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          initGlobe();
        }
      },
      { rootMargin: "300px 0px", threshold: 0.01 }
    );
    observer.observe(container);
    rafId = requestAnimationFrame(renderFrame);

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      canvas.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerDownX === null) return;
      const delta = e.clientX - pointerDownX;
      pointerDelta = delta / 180;
    };

    const onPointerUp = () => {
      if (pointerDownX !== null) {
        phi += pointerDelta;
        pointerDelta = 0;
        pointerDownX = null;
        canvas.style.cursor = "grab";
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      globe?.destroy();
    };
  }, []);

  return (
    <div className="globe-canvas-wrap" ref={containerRef}>
      <canvas
        ref={canvasRef}
        className={`globe-canvas ${ready ? "globe-canvas-ready" : ""}`}
        aria-label="Interactive global collaboration map"
      />
    </div>
  );
};

const ServicesGlobal = () => {
  return (
    <section className="services-global-section" id="services">
      <div className="services-global-backdrop" aria-hidden="true">
        <div className="services-global-spotlight" />
        <div className="services-global-grid-bg" />
        <div className="services-scanline" />
      </div>

      <div className="services-global-container section-container">
        <div className="services-global-columns">
          {/* Left Column: Services */}
          <div className="services-column">
            <div className="services-header">
              <div className="section-pill-wrap">
                <span className="section-pill section-pill-teal">SERVICES</span>
                <span className="section-pill-spark" aria-hidden="true" />
              </div>
              <h2 className="services-heading">What I Can Offer</h2>
              <p className="services-subheading">
                Product-minded engineering services focused on performance,
                stability, and measurable business impact.
              </p>
            </div>

            <div className="services-index-label">SERVICES.INDEX.TS</div>

            <div className="services-cards-grid">
              {services.map((service) => (
                <article className="service-card" key={service.index}>
                  <div className="service-card-top">
                    <span className="service-emoji" aria-hidden="true">
                      {service.emoji}
                    </span>
                    <span className="service-idx">[{service.index}]</span>
                  </div>

                  <div className="service-title-row">
                    <h3 className="service-card-title">{service.title}</h3>
                    <div className="service-constellation" aria-hidden="true">
                      <span className="constellation-dot c-dot-1" />
                      <span className="constellation-dot c-dot-2" />
                      <span className="constellation-dot c-dot-3" />
                    </div>
                  </div>

                  <p className="service-card-desc">{service.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Global Reach */}
          <div className="global-column">
            <div className="services-header">
              <div className="section-pill-wrap">
                <span className="section-pill section-pill-cyan">
                  GLOBAL REACH
                </span>
                <span className="section-pill-spark" aria-hidden="true" />
              </div>
              <h2 className="services-heading">Let&apos;s Build Products</h2>
              <p className="services-subheading">
                Open to collaboration on scalable and performance-focused
                systems, and long-term engineering delivery.
              </p>
            </div>

            <div className="globe-frame">
              <GlobeCanvas />
              <div className="globe-fade" aria-hidden="true" />

              <div className="globe-overlay-card">
                <h3 className="globe-card-title">WANT TO WORK TOGETHER</h3>
                <p className="globe-card-text">
                  Available for remote freelance work, internships, and
                  full-stack projects
                </p>

                <div className="globe-actions">
                  <a
                    href="mailto:shashankchawale@gmail.com"
                    className="globe-btn globe-btn-primary"
                    data-cursor="disable"
                  >
                    <span className="globe-btn-fill" aria-hidden="true" />
                    <span className="globe-btn-default">
                      <span className="globe-btn-dot" />
                      <span>CONNECT</span>
                    </span>
                    <span className="globe-btn-hover" aria-hidden="true">
                      CONNECT →
                    </span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/shashank-chawale-31b1a5343"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="globe-btn globe-btn-secondary"
                    data-cursor="disable"
                  >
                    <span className="globe-btn-fill" aria-hidden="true" />
                    <span className="globe-btn-default">
                      <span className="globe-btn-dot" />
                      <span>LINKEDIN</span>
                    </span>
                    <span className="globe-btn-hover" aria-hidden="true">
                      LINKEDIN →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGlobal;
