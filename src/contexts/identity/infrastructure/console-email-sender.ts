import { logger } from "@/shared/infrastructure/logger";
import type { EmailSender } from "../application/email-sender";

/**
 * Development adapter: writes the email's link to the server log instead of sending it.
 * Production needs a real provider adapter before launch (spec: in-app only for reminders,
 * but verification and reset links must be emailed).
 */
export const consoleEmailSender: EmailSender = {
  async send({ to, subject, text }) {
    logger.info("Email (dev only, not sent)", {
      to,
      subject,
      link: text.match(/https?:\/\/\S+/)?.[0],
    });
  },
};
