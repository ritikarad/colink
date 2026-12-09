/** Port: deliver transactional identity emails (verification, password reset). */
export interface EmailSender {
  send(message: { to: string; subject: string; text: string }): Promise<void>;
}
