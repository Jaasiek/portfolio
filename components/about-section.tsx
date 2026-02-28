"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Python",
  "Flask",
  "FastAPI",
  "WebSockets",
  "Tailwind CSS",
  "PostgreSQL",
  "Git",
  "Java",
  "JUnit",
  "Spring Boot",
  "JPA",
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="o-mnie" ref={ref} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-medium tracking-widest uppercase text-muted-foreground">
          O mnie
        </p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kim jestem i czym się zajmuję
        </h2>

        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div className="space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe
              adipisci quae architecto, doloribus magni officiis atque nostrum,
              maxime numquam deserunt modi dolor! Suscipit omnis sint maxime,
              harum laboriosam quis aspernatur.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia
              tempora consectetur libero debitis, perferendis fuga nostrum ipsum
              esse illum, aut, excepturi error eum consequatur sit! Fuga eaque
              corrupti doloremque sint?e
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-muted-foreground">
              Technologie, jakich używam
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
