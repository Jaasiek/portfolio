import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";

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
      { success: true, message: "Wiadomość została wysłana pomyślnie." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Nieprawidłowe dane wejściowe." },
      { status: 400 }
    );
  }
}
