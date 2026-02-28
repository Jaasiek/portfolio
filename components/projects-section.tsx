"use client";

import { useEffect, useRef } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Ecu Tunning App",
    description:
      "Aplikacja webowa skonstułowana w celu składania zamówień dla serwisu samochodowego specjalizującego się w tuningowaniu saomchodów",
    stack: ["Next.js", "TypeScript", "Tailwind", "ShadCN"],
    github: "https://github.com/Jaasiek/ecu-tuning-app",
    demo: "https://ecu-tuning-app.vercel.app",
  },
  {
    title: "Organy Front-END",
    description:
      "Graficzny interfejs użytkownika do obsługi organami kościelnymi, z przejźystą, intuicyjną i łatwą w obsłudze logiką. System ten funkcjonuje w pełni w Kościele Rzymskokatolickim pw. Wniebowzięcia NMP w Kamieńczyku",
    stack: ["React", "JavaScript", "WebSocket", "SCSS", "Vite"],
    github: "https://github.com/Jaasiek/organs_driver",
  },
  {
    title: "Organy Back-END",
    description:
      "Backendowa aplikacja skonstrułowana do zarządania magistralami wyjścia i wejścia 74HC595 & 74HC165 do sterowania odpowiednimi cewkami w organach kościelnych z interfejsem użytkownika. System ten funkcjonuje w pełni w Kościele Rzymskokatolickim pw. Wniebowzięcia NMP w Kamieńczyku",
    stack: ["Python", "Flask", "WebSocket"],
    github: "https://github.com/Jaasiek/organy_BACK",
  },
  {
    title: "SIP",
    description:
      "Rekonstrukcja systemu informacji pasażerów funkcjonującego w Warszawie. Jest to mój pierwszy projekt programistyczny, stąd też bardzo nietypowe podejście, świadczące o tym, że mimo braku wszystkich umiejętności nie poddaję się i z całych sił staram się dopiąć projekt z posiadaną wiedzą :)",
    stack: ["HTML", "Python", "JavaScript", "WebSocket", "Flask", "CSS"],
    github: "https://github.com/Jaasiek/SIP",
  },
  {
    title: "Weather API",
    description:
      "Proste aplikacja do obsługi api pogodowego z zastosowaniem trójwartstwowej architektury",
    stack: ["Python", "Flask", "Three-tier architecture"],
    github: "https://github.com/Jaasiek/Projekt-weather-api",
  },
  {
    title: "Bike4Life",
    description:
      "Projekt rowerowego sklepu internetowego, z pełną funkcjonalnością koszyka, kodów rabatowych i responsywnością",
    stack: ["React", "JavaScript", "SCSS"],
    github: "https://github.com/Jaasiek/Bike4Life",
  },
  {
    title: "Easy work",
    description:
      "Skrypt w pythonie służacy do parsowania plików CSV z rozpiską zadań do plików FCP-XML (rozszerzenie programu Final Cut Pro) w celu tworzenia podstaw programów telewizyjnych - automatyczne dodawanie intro i outro na podstawie godzin zawartych w pliku CSV",
    stack: ["Python", "Pandas"],
    github: "https://github.com/Jaasiek/EasyWork",
  },
  {
    title: "Car park",
    description:
      "Podstawowy system do obsługi parkingu samochodowego, z obsługą pojazdów, biletów i liczeniem na ich podstawie opłaty za postój",
    stack: ["Java", "JUnit"],
    github: "https://github.com/Jaasiek/car_park_system",
  },
];

export function ProjectsSection() {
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
      { threshold: 0.1 }
    );

    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projekty" ref={ref} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-medium tracking-widest uppercase text-muted-foreground">
          Projekty
        </p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Wybrane realizacje
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-3">
                <Button variant="outline" size="sm" className="gap-1.5" asChild>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="size-3.5" />
                    GitHub
                  </a>
                </Button>
                {project.demo && (
                  <Button size="sm" className="gap-1.5" asChild>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-3.5" />
                      Demo
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
