import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { transporter } from '../config/mailer';
import { sessionEmail } from '../utils/emailTemplates';
import { SessionData } from '../schemas/sessionsSchema';

export async function submitSession(req: Request, res: Response) {
  try {
    const data: SessionData = req.body;

    // Insert into Supabase
    const { error } = await supabase
      .from('session_bookings')
      .insert([data]);

    if (error) {
      console.error('Supabase error:', error);
      throw new Error('Database insertion failed');
    }

    // Send notification email
    const { subject, html } = sessionEmail(data);
    
    await transporter.sendMail({
      from: `"Ascot Abroad" <${process.env.ZOHO_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject,
      html,
    });

    res.status(201).json({ 
      success: true, 
      message: 'Session booking submitted successfully' 
    });

  } catch (error: any) {
    console.error('Session submission error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error - Please try again later' 
    });
  }
}