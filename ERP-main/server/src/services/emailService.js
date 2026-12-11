/**
 * Email service interface.
 * Replace sendPasswordResetEmail implementation with an SMTP / SES / SendGrid provider in production.
 */
export const emailService = {
  async sendPasswordResetEmail({ to, name, resetUrl }) {
    console.info(
      `[EmailService] Password reset requested for ${name || to} (${to}). Reset URL: ${resetUrl}`
    );
  },
};
