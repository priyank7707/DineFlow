import { useEffect, useState } from "react";

const SPLASH_PARTICLES = [
  { size: 48, left: 6, delay: 0.2, duration: 8.5 },
  { size: 26, left: 12, delay: 2.4, duration: 7.2 },
  { size: 62, left: 18, delay: 1.1, duration: 9.8 },
  { size: 34, left: 24, delay: 4.3, duration: 6.9 },
  { size: 52, left: 30, delay: 0.8, duration: 8.2 },
  { size: 24, left: 35, delay: 5.1, duration: 7.6 },
  { size: 68, left: 41, delay: 1.9, duration: 10.1 },
  { size: 30, left: 46, delay: 3.6, duration: 6.6 },
  { size: 58, left: 52, delay: 0.5, duration: 9.2 },
  { size: 28, left: 58, delay: 6.0, duration: 7.8 },
  { size: 44, left: 63, delay: 2.1, duration: 8.7 },
  { size: 70, left: 68, delay: 4.8, duration: 10.4 },
  { size: 32, left: 73, delay: 1.4, duration: 7.1 },
  { size: 54, left: 78, delay: 3.2, duration: 8.9 },
  { size: 22, left: 82, delay: 5.6, duration: 6.4 },
  { size: 64, left: 86, delay: 0.9, duration: 9.5 },
  { size: 38, left: 90, delay: 2.9, duration: 7.4 },
  { size: 46, left: 94, delay: 4.1, duration: 8.3 },
  { size: 28, left: 15, delay: 6.7, duration: 7.9 },
  { size: 40, left: 50, delay: 2.7, duration: 8.1 },
];

function SplashScreen() {
  const [fadingOut, setFadingOut] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let removeTimer;

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
      removeTimer = setTimeout(() => {
        setVisible(false);
      }, 600);
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="splash-screen"
      aria-label="Loading DineFlow"
      className={fadingOut ? "fade-out" : ""}
    >
      <div className="splash-particles" aria-hidden="true">
        {SPLASH_PARTICLES.map((p, index) => (
          <div
            key={index}
            className="splash-particle"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="splash-content">
        <div className="splash-logo-container">
          <div className="splash-logo-ring" aria-hidden="true" />

          <div className="splash-logo-emblem" aria-hidden="true">
            <div className="splash-logo-inner-ring-outer" />
            <div className="splash-logo-inner-ring-inner" />
            <span className="splash-logo-letter">D</span>
            <span className="splash-logo-dot" />
          </div>
        </div>

        <p className="splash-brand">
          Dine<span>Flow</span>
        </p>

        <p className="splash-tagline">Restaurant &amp; Dining</p>

        <div className="splash-loader" aria-hidden="true">
          <div className="splash-dot" />
          <div className="splash-dot" />
          <div className="splash-dot" />
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
