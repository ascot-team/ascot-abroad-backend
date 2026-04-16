import { Request, Response } from 'express';
import { supabase } from '../config/supabase';
import { transporter } from '../config/mailer';
import { counsellingEmail } from '../utils/emailTemplates';
import { CounsellingData } from '../schemas/counsellingSchema';

export async function submitCounselling(req: Request, res: Response) {
  try {
    const data: CounsellingData = req.body;

    // Insert into Supabase
    const { error } = await supabase
      .from('counselling_leads')
      .insert([data]);

    if (error) {
      console.error('Supabase error:', error);
      throw new Error('Database insertion failed');
    }

    // Send notification email
    const { subject, html } = counsellingEmail(data);
    
    await transporter.sendMail({
      from: `"Ascot Abroad" <${process.env.ZOHO_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject,
      html,
    });

    res.status(201).json({ 
      success: true, 
      message: 'Counselling request submitted successfully' 
    });

  } catch (error: any) {
    console.error('Counselling submission error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error - Please try again later' 
    });
  }
}