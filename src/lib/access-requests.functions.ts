import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { z } from "zod";

const accessRequestSchema = z.object({
  email: z.string().trim().email().max(255),
  trap: z.string().max(200).optional(),
});

export const submitAccessRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => accessRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("access_requests").insert({
      id,
      email: data.email,
    });

    if (error) return { ok: false as const };
    if (data.trap) return { ok: true as const };

    const notification = await notifyOwner(
      {
        subject: "New MemoryVault private-access request",
        text: `A new visitor requested MemoryVault early access.\n\nEmail: ${data.email}\nRequest ID: ${id}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `memoryvault-access-${id}`,
      },
    );

    console.log("owner notification", JSON.stringify(notification));
    return { ok: true as const };
  });
