import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const transporter = nodemailer.createTransport({
  host: process.env.ZOHO_HOST || 'smtp.zoho.in',
  port: Number(process.env.ZOHO_PORT) || 465,
  secure: true, // SSL
  auth: {
    user: process.env.ZOHO_USER,
    pass: process.env.ZOHO_PASS,
  },
});

// Test connection on startup
transporter.verify((err, success) => {
  if (err) {
    console.error('✗ Zoho SMTP connection failed:', err.message);
  } else {
    console.log('✓ Zoho SMTP ready');
  }
});