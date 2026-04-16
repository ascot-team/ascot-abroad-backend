import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabase';

// Admin Login
export async function login(req: Request, res: Response) {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Password is required' 
      });
    }

    const isValid = await bcrypt.compare(
      password, 
      process.env.ADMIN_PASSWORD_HASH!
    );

    if (!isValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET!,
      { expiresIn: '8h' }
    );

    res.json({ 
      success: true, 
      token,
      message: 'Login successful' 
    });

  } catch (error: any) {
    console.error('Admin login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
}

// Get all counselling leads
export async function getCounselling(req: Request, res: Response) {
  try {
    const { data, error } = await supabase
      .from('counselling_leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error: any) {
    console.error('Get counselling error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch counselling leads' 
    });
  }
}

// Get all session bookings
export async function getSessions(req: Request, res: Response) {
  try {
    const { data, error } = await supabase
      .from('session_bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error: any) {
    console.error('Get sessions error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch session bookings' 
    });
  }
}

// Get all demo bookings
export async function getDemos(req: Request, res: Response) {
  try {
    const { data, error } = await supabase
      .from('demo_bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error: any) {
    console.error('Get demos error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch demo bookings' 
    });
  }
}

// Update counselling lead status
export async function updateCounselling(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { error } = await supabase
      .from('counselling_leads')
      .update({ status })
      .eq('id', id);

    if (error) throw error;

    res.json({ 
      success: true, 
      message: 'Status updated successfully' 
    });
  } catch (error: any) {
    console.error('Update counselling error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update status' 
    });
  }
}

// Update session booking status
export async function updateSession(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { error } = await supabase
      .from('session_bookings')
      .update({ status })
      .eq('id', id);

    if (error) throw error;

    res.json({ 
      success: true, 
      message: 'Status updated successfully' 
    });
  } catch (error: any) {
    console.error('Update session error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update status' 
    });
  }
}

// Update demo booking status
export async function updateDemo(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { error } = await supabase
      .from('demo_bookings')
      .update({ status })
      .eq('id', id);

    if (error) throw error;

    res.json({ 
      success: true, 
      message: 'Status updated successfully' 
    });
  } catch (error: any) {
    console.error('Update demo error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update status' 
    });
  }
}