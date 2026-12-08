import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const rsvp = z.object({
  name: z.string().trim().min(1).max(100),
  attending: z.boolean(),
  guestCount: z.number().int().nonnegative().safe(),
  mobile: z.string().regex(/^\+?\d{7,15}$/),
  message: z.string().trim().min(1).max(1500),
}).refine((data) => data.attending ? data.guestCount >= 1 : data.guestCount === 0);

export const submitRsvp = createServerFn({ method: "POST" })
  .inputValidator(rsvp)
  .handler(async ({ data }) => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) return { sent: false };

    const text = [
      "New Wedding RSVP",
      `Name: ${data.name}`,
      `Attending: ${data.attending ? "Yes" : "No"}`,
      `Total guests: ${data.guestCount}`,
      `Mobile: ${data.mobile}`,
      `Message: ${data.message}`,
    ].join("\n");

    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
        signal: AbortSignal.timeout(12000),
      });
      return { sent: response.ok && (await response.json()).ok === true };
    } catch {
      return { sent: false };
    }
  });
