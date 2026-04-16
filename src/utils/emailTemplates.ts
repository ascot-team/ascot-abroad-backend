import { CounsellingData } from '../schemas/counsellingSchema';
import { SessionData } from '../schemas/sessionsSchema';
import { DemoData } from '../schemas/demosSchema';

const emailStyles = `
  body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
  .container { max-width: 600px; margin: 20px auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
  .header { background: #0f4c81; color: white; padding: 20px; text-align: center; }
  .header h1 { margin: 0; font-size: 24px; }
  .content { padding: 30px; }
  .field-row { display: table; width: 100%; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
  .field-label { display: table-cell; font-weight: bold; color: #0f4c81; width: 40%; padding-right: 10px; }
  .field-value { display: table-cell; color: #333; }
  .footer { background: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666; }
  .badge { display: inline-block; padding: 4px 12px; border-radius: 4px; font-size: 12px; font-weight: bold; text-transform: uppercase; }
  .badge-online { background: #10b981; color: white; }
  .badge-offline { background: #f59e0b; color: white; }
`;

export function counsellingEmail(data: CounsellingData): { subject: string; html: string } {
  const subject = `New Counselling Lead — ${data.name}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head><style>${emailStyles}</style></head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 Ascot Abroad</h1>
          <p style="margin: 5px 0 0 0;">New Counselling Request</p>
        </div>
        <div class="content">
          <div class="field-row">
            <div class="field-label">Name:</div>
            <div class="field-value">${data.name}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Email:</div>
            <div class="field-value"><a href="mailto:${data.email}">${data.email}</a></div>
          </div>
          <div class="field-row">
            <div class="field-label">Phone:</div>
            <div class="field-value"><a href="tel:${data.phone}">${data.phone}</a></div>
          </div>
          <div class="field-row">
            <div class="field-label">Subject:</div>
            <div class="field-value">${data.subject}</div>
          </div>
          ${data.message ? `
          <div class="field-row">
            <div class="field-label">Message:</div>
            <div class="field-value">${data.message}</div>
          </div>
          ` : ''}
          <div class="field-row" style="border-bottom: none;">
            <div class="field-label">Submitted:</div>
            <div class="field-value">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</div>
          </div>
        </div>
        <div class="footer">
          This is an automated notification from ascotabroad.com
        </div>
      </div>
    </body>
    </html>
  `;
  
  return { subject, html };
}

export function sessionEmail(data: SessionData): { subject: string; html: string } {
  const subject = `New Session Booking — ${data.name} [${data.mode.toUpperCase()}]`;
  const modeBadge = data.mode === 'online' 
    ? '<span class="badge badge-online">Online</span>' 
    : '<span class="badge badge-offline">Offline</span>';
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head><style>${emailStyles}</style></head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 Ascot Abroad</h1>
          <p style="margin: 5px 0 0 0;">New Session Booking</p>
        </div>
        <div class="content">
          <div class="field-row">
            <div class="field-label">Mode:</div>
            <div class="field-value">${modeBadge}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Preferred Date:</div>
            <div class="field-value">${new Date(data.preferred_date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Preferred Time:</div>
            <div class="field-value">${data.preferred_time}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Name:</div>
            <div class="field-value">${data.name}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Email:</div>
            <div class="field-value"><a href="mailto:${data.email}">${data.email}</a></div>
          </div>
          <div class="field-row">
            <div class="field-label">Interested Country:</div>
            <div class="field-value">${data.interested_country}</div>
          </div>
          ${data.message ? `
          <div class="field-row">
            <div class="field-label">Message:</div>
            <div class="field-value">${data.message}</div>
          </div>
          ` : ''}
          <div class="field-row" style="border-bottom: none;">
            <div class="field-label">Submitted:</div>
            <div class="field-value">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</div>
          </div>
        </div>
        <div class="footer">
          This is an automated notification from ascotabroad.com
        </div>
      </div>
    </body>
    </html>
  `;
  
  return { subject, html };
}

export function demoEmail(data: DemoData): { subject: string; html: string } {
  const subject = `New Demo Booking — ${data.name} | ${data.preferred_destination}`;
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head><style>${emailStyles}</style></head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 Ascot Abroad</h1>
          <p style="margin: 5px 0 0 0;">New Demo Booking</p>
        </div>
        <div class="content">
          <div class="field-row">
            <div class="field-label">Name:</div>
            <div class="field-value">${data.name}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Email:</div>
            <div class="field-value"><a href="mailto:${data.email}">${data.email}</a></div>
          </div>
          <div class="field-row">
            <div class="field-label">Mobile:</div>
            <div class="field-value"><a href="tel:${data.mobile}">${data.mobile}</a></div>
          </div>
          <div class="field-row">
            <div class="field-label">City:</div>
            <div class="field-value">${data.city}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Preferred Destination:</div>
            <div class="field-value">${data.preferred_destination}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Batch Type:</div>
            <div class="field-value">${data.batch_type}</div>
          </div>
          <div class="field-row">
            <div class="field-label">Needs Coaching:</div>
            <div class="field-value">${data.needs_coaching ? '<strong style="color: #10b981;">Yes</strong>' : 'No'}</div>
          </div>
          <div class="field-row" style="border-bottom: none;">
            <div class="field-label">Submitted:</div>
            <div class="field-value">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</div>
          </div>
        </div>
        <div class="footer">
          This is an automated notification from ascotabroad.com
        </div>
      </div>
    </body>
    </html>
  `;
  
  return { subject, html };
}