"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Mail } from "lucide-react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      requestAnimationFrame(() => {
        el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    }
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="flex min-h-[100dvh] flex-col items-center justify-center px-6 pt-20"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="mb-4 text-sm font-medium tracking-widest uppercase text-muted-foreground">
          Full-Stack Developer / Front-End Developer / Java enthusiast
        </p>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Jan Gawlak
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum veniam
          atque soluta fugit magni, in animi quia. Perferendis sit ab reiciendis
          dicta dolores possimus quo vel, nam accusamus repellendus. Vitae.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            onClick={() => scrollTo("#kontakt")}
            className="gap-2"
          >
            <Mail className="size-4" />
            Skontaktuj się ze mną
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => scrollTo("#projekty")}
            className="gap-2"
          >
            <ArrowDown className="size-4" />
            Zobacz projekty
          </Button>
        </div>
      </div>
    </section>
  );
}
