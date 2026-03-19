"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type ImmersiveScreenProps = {
  id?: string;
  background: string;
  children: ReactNode;
  className?: string;
};

export function ImmersiveScreen({
  id,
  background,
  children,
  className,
}: ImmersiveScreenProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const current = sectionRef.current;
    if (!current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsVisible(entry.isIntersecting));
      },
      { threshold: 0.25 },
    );

    observer.observe(current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateParallax = () => {
      const current = sectionRef.current;
      if (!current) {
        return;
      }

      const rect = current.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = (viewport - rect.top) / (viewport + rect.height);
      const normalized = Math.max(0, Math.min(1, progress));
      setParallax((normalized - 0.5) * 56);
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);

    return () => {
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  const backgroundStyle = {
    backgroundImage: `url(${background})`,
    transform: `translate3d(0, ${parallax}px, 0) scale(1.12)`,
  } as CSSProperties;

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`immersive-screen ${isVisible ? "immersive-screen--visible" : ""} ${
        className ?? ""
      }`}
    >
      <div className="immersive-screen__background" style={backgroundStyle} />
      <div className="immersive-screen__grid" />
      <div className="immersive-screen__overlay" />
      <div className="immersive-screen__content">{children}</div>
    </section>
  );
}
