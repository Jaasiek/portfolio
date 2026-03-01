import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Imię musi mieć co najmniej 2 znaki"),
  email: z.string().email("Podaj prawidłowy adres e-mail"),
  message: z.string().min(10, "Wiadomość musi mieć co najmniej 10 znaków"),
});
