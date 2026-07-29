import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: parseInt(process.env.SMTP_PORT || '587') === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify connection configuration if SMTP_USER is set
if (process.env.SMTP_USER) {
  transporter.verify((error) => {
    if (error) {
      console.warn('[Nodemailer Warning]: SMTP Transporter failed to verify:', error.message);
    } else {
      console.log('[Nodemailer]: Ready to send emails.');
    }
  });
}

export default transporter;
