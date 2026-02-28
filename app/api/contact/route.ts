import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Imię musi mieć co najmniej 2 znaki"),
  email: z.string().email("Podaj prawidłowy adres e-mail"),
  message: z.string().min(10, "Wiadomość musi mieć co najmniej 10 znaków"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      return NextResponse.json(
        { error: "Błąd walidacji", details: errors },
        { status: 400 }
      );
    }

    // Here you would normally send an email, save to DB, etc.
    // For now we just return success.
    console.log("Contact form submission:", result.data);

    return NextResponse.json(
      { success: true, message: "Wiadomość  zostaławysłana pomyślnie." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowe dane wejściowe." },
      { status: 400 }
    );
  }
}
