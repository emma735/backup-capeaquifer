import express from "express";
import nodemailer from 'nodemailer';
import Detail from "../models/Detail.js";

const router = express.Router();

// Test GET route
router.get('/test', (req, res) => {
  res.json({ success: true, message: 'Backend is working!' });
});

// POST route to send email
router.post('/send', async (req, res) => {
  const { name, email, message, location } = req.body;

  if (!name || !email || !message || !location) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,  // fixed: EMAIL_USER not EMAIL_user
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `Customer Inquiry from ${name}`,
      text: `${message}\nLocation: ${location}`,  // include location in text
      html: `
      <div style="font-family: Arial, sans-serif; line-height:1.5,color:#333;">
      <h2 style="color:#2E86C1;">New Customer Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Message:</strong></p>
        <p style="padding:10px;background:#f4f4f4; border-radius:5px;">${message}</p>
      </div>
        `,
    });

    res.json({ success: true, message: 'Email sent successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

export default router;
