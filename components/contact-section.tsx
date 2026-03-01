"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { sendMessage } from "../lib/api/sendMessage";
import { SubmitHandler } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Send, Loader2 } from "lucide-react";
import { contactSchema } from "@/lib/schemas";
import { ContactFormValues } from "@/lib/types";
import { error } from "console";

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: submitMessage, isPending } = useMutation({
    mutationFn: sendMessage,

    onSuccess: () => {
      toast.success("Wiadomość wysłana!", {
        description:
          "Dziękuję za kontakt. Odpowiem najszybciej jak to możliwe.",
      });
      form.reset();
    },

    onError: (error: any) => {
      toast.error("Błąd wysyłania", {
        description: error?.message || "Spróbuj ponownie później.",
      });
    },
  });

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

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

  const onSubmit: SubmitHandler<ContactFormValues> = (data) => {
    submitMessage(data);
  };

  // async function onSubmit(data: ContactFormValues) {
  //   setIsSubmitting(true);
  //   try {
  //     const res = await fetch("/api/contact", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(data),
  //     });

  //     const result = await res.json();

  //     if (res.ok) {
  //       toast.success("Wiadomość wysłana!", {
  //         description:
  //           "Dziękuję za kontakt. Odpowiem najszybciej jak to możliwe.",
  //       });
  //       form.reset();
  //     } else {
  //       toast.error("Błąd wysyłania", {
  //         description: result.error || "Spróbuj ponownie później.",
  //       });
  //     }
  //   } catch {
  //     toast.error("Błąd połączenia", {
  //       description:
  //         "Nie udało się wysłać wiadomości. Sprawdź połączenie z internetem.",
  //     });
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // }

  return (
    <section id="kontakt" ref={ref} className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl">
          <p className="mb-2 text-sm font-medium tracking-widest uppercase text-muted-foreground">
            Kontakt
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Porozmawiajmy
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Masz pytanie lub propozycję współpracy? Wypełnij formularz poniżej,
            a skontaktuję się z Tobą najszybciej jak to możliwe.
          </p>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-8 space-y-6"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Imię</FormLabel>
                    <FormControl>
                      <Input placeholder="Jan Kowalski" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="jan@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Wiadomość</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Opisz swój projekt lub pytanie..."
                        className="min-h-32 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="w-full gap-2 sm:w-auto"
              >
                {isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4" />
                )}
                {isPending ? "Wysyłanie..." : "Wyślij wiadomość"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
