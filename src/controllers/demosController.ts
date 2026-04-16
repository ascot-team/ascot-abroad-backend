import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { transporter } from '../config/mailer';
import { demoEmail } from '../utils/emailTemplates';
import { DemoData } from '../schemas/demosSchema';

export async function submitDemo(req: Request, res: Response) {
  try {
    const data: DemoData = req.body;

    // Insert into Supabase
    const { error } = await supabase
      .from('demo_bookings')
      .insert([data]);

    if (error) {
      console.error('Supabase error:', error);
      throw new Error('Database insertion failed');
    }

    // Send notification email
    const { subject, html } = demoEmail(data);
    
    await transporter.sendMail({
      from: `"Ascot Abroad" <${process.env.ZOHO_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject,
      html,
    });

    res.status(201).json({ 
      success: true, 
      message: 'Demo booking submitted successfully' 
    });

  } catch (error: any) {
    console.error('Demo submission error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error - Please try again later' 
    });
  }
}