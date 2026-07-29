import transporter from '../config/nodemailer.js';

/**
 * Service for sending transactional emails via Nodemailer
 */
export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    if (!process.env.SMTP_USER) {
      console.log(`[Email Mock Sent]: To: ${to} | Subject: ${subject}`);
      return { mock: true, message: 'SMTP credentials not provided in .env, email logged' };
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"MedNova Healthcare" <no-reply@mednova.com>',
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email Sent]: Message ID: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error(`[Email Service Error]: ${error.message}`);
    // Non-blocking for primary flows
    return null;
  }
};

/**
 * Send welcome registration email
 */
export const sendWelcomeEmail = async (user) => {
  const subject = 'Welcome to MedNova Healthcare Platform';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #0284c7;">Welcome to MedNova, ${user.name}!</h2>
      <p>Thank you for registering with MedNova. Your account has been successfully created.</p>
      <p>You can now log in to manage your appointments, view medical records, and access healthcare services.</p>
      <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
      <p style="color: #666; font-size: 12px;">If you did not create this account, please contact our support team immediately.</p>
    </div>
  `;
  return sendEmail({ to: user.email, subject, html, text: `Welcome to MedNova, ${user.name}!` });
};

/**
 * Send appointment confirmation email
 */
export const sendAppointmentEmail = async (appointment, patient, doctor) => {
  const subject = `Appointment Confirmation - MedNova`;
  const formattedDate = new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #0284c7;">Appointment Booked Successfully</h2>
      <p>Dear ${patient.name},</p>
      <p>Your appointment with <strong>Dr. ${doctor.name}</strong> (${doctor.specialization}) has been scheduled.</p>
      <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; margin: 15px 0;">
        <p><strong>Date:</strong> ${formattedDate}</p>
        <p><strong>Time Slot:</strong> ${appointment.timeSlot}</p>
        <p><strong>Reason:</strong> ${appointment.reason}</p>
        <p><strong>Status:</strong> ${appointment.status.toUpperCase()}</p>
      </div>
      <p>Please arrive 10 minutes prior to your scheduled time.</p>
    </div>
  `;
  return sendEmail({ to: patient.email, subject, html, text: `Appointment confirmed with Dr. ${doctor.name} on ${formattedDate} at ${appointment.timeSlot}` });
};

/**
 * Send contact reply email
 */
export const sendContactReplyEmail = async (contact) => {
  const subject = `Re: ${contact.subject} - MedNova Support`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #0284c7;">Response from MedNova Healthcare</h2>
      <p>Dear ${contact.name},</p>
      <p>Thank you for reaching out to us. Below is our response to your inquiry regarding "<em>${contact.subject}</em>":</p>
      <blockquote style="background-color: #f1f5f9; padding: 12px; border-left: 4px solid #0284c7; margin: 15px 0;">
        ${contact.replyMessage}
      </blockquote>
      <p>Best regards,<br/>MedNova Support Team</p>
    </div>
  `;
  return sendEmail({ to: contact.email, subject, html, text: contact.replyMessage });
};
