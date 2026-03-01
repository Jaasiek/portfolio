import { ContactFormValues } from "@/lib/types";

export const sendMessage = async (content: ContactFormValues) => {
  const response = await fetch("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(content),
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data?.error || "Błąd wysyłania");
  }

  return response.json();
};
