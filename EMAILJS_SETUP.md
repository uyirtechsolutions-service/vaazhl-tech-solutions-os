# EmailJS Setup Guide for Vaazhl Tech

## Overview
This guide will help you set up EmailJS to send contact form submissions to both:
1. **Vaazhl Tech** (vaazhltechsolutions@gmail.com) - Receive client inquiries
2. **Client** - Receive auto-reply confirmation

---

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

---

## Step 2: Add Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Select **Gmail** (or your preferred email provider)
4. Connect your email account (vaazhltechsolutions@gmail.com)
5. Note the **Service ID** (e.g., `service_abc123`)

---

## Step 3: Create Email Templates

### Template 1: Notification to Vaazhl Tech

**Template Name:** `contact_notification`

**Subject:**
```
New Inquiry from {{client_name}} - Vaazhl Tech Website
```

**Content (HTML):**
```html
  <!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #7C3AED, #3B82F6); padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
    .header h1 { color: #fff; margin: 0; font-size: 24px; }
    .content { background: #f9f9f9; padding: 20px; border: 1px solid #e0e0e0; }
    .field { margin-bottom: 15px; }
    .field-label { font-weight: bold; color: #7C3AED; font-size: 12px; text-transform: uppercase; }
    .field-value { margin-top: 5px; padding: 10px; background: #fff; border-radius: 4px; border: 1px solid #e0e0e0; }
    .footer { background: #1a1a1a; color: #888; padding: 15px; text-align: center; font-size: 12px; border-radius: 0 0 8px 8px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚀 New Contact Form Submission</h1>
    </div>
    <div class="content">
      <p>A new inquiry has been received through the Vaazhl Tech website.</p>
      
      <div class="field">
        <div class="field-label">Client Name</div>
        <div class="field-value">{{client_name}}</div>
      </div>
      
      <div class="field">
        <div class="field-label">Email Address</div>
        <div class="field-value">{{client_email}}</div>
      </div>
      
      <div class="field">
        <div class="field-label">Phone Number</div>
        <div class="field-value">{{client_phone}}</div>
      </div>
      
      <div class="field">
        <div class="field-label">Project Requirements</div>
        <div class="field-value">{{client_requirement}}</div>
      </div>
      
      <p style="margin-top: 20px; padding: 10px; background: #fff3cd; border-radius: 4px;">
        <strong>⏰ Action Required:</strong> Please respond to this inquiry within 12 hours as promised.
      </p>
    </div>
    <div class="footer">
      <p>This email was sent from the Vaazhl Tech website contact form.</p>
      <p>© 2025 Vaazhl Tech Solutions</p>
    </div>
  </div>
</body>
</html>
```

**Template Settings:**
- **To Email:** `{{to_email}}` (this will be vaazhltechsolutions@gmail.com)
- **From Name:** `Vaazhl Tech Website`
- **Reply To:** `{{client_email}}`

---

### Template 2: Auto-Reply to Client

**Template Name:** `contact_autoreply`

**Subject:**
```
Thank you for contacting Vaazhl Tech, {{client_name}}!
```

**Content (HTML):**
```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #7C3AED, #3B82F6); padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
    .header h1 { color: #fff; margin: 0; font-size: 28px; }
    .header p { color: rgba(255,255,255,0.8); margin: 10px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border: 1px solid #e0e0e0; }
    .highlight { background: #fff; padding: 20px; border-radius: 8px; border-left: 4px solid #7C3AED; margin: 20px 0; }
    .cta-button { display: inline-block; background: #7C3AED; color: #fff; padding: 12px 30px; text-decoration: none; border-radius: 25px; margin-top: 20px; }
    .footer { background: #1a1a1a; color: #888; padding: 20px; text-align: center; font-size: 12px; border-radius: 0 0 8px 8px; }
    .footer a { color: #7C3AED; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Thank You, {{client_name}}! 🎉</h1>
      <p>We've received your message and will get back to you soon.</p>
    </div>
    <div class="content">
      <p>Dear {{client_name}},</p>
      
      <p>Thank you for reaching out to <strong>Vaazhl Tech Solutions</strong>. We appreciate your interest in our services and are excited to learn more about your project.</p>
      
      <div class="highlight">
        <h3 style="margin-top: 0; color: #7C3AED;">What happens next?</h3>
        <ul>
          <li>Our team will review your requirements</li>
          <li>We'll get back to you within <strong>12 hours</strong></li>
          <li>We'll schedule a call to discuss your project in detail</li>
        </ul>
      </div>
      
      <p>In the meantime, feel free to explore our services or reach out directly:</p>
      
      <p>
        📧 <strong>Email:</strong> vaazhltechsolutions@gmail.com<br>
        🌐 <strong>Website:</strong> <a href="#" style="color: #7C3AED;">www.vaazhltech.com</a>
      </p>
      
      <p>We look forward to working with you!</p>
      
      <p>Best regards,<br><strong>The Vaazhl Tech Team</strong></p>
    </div>
    <div class="footer">
      <p>© 2025 Vaazhl Tech Solutions. All rights reserved.</p>
      <p>This is an automated response. Please do not reply to this email.</p>
      <p>For urgent inquiries, email us at <a href="mailto:vaazhltechsolutions@gmail.com">vaazhltechsolutions@gmail.com</a></p>
    </div>
  </div>
</body>
</html>
```

**Template Settings:**
- **To Email:** `{{to_email}}` (this will be the client's email)
- **From Name:** `Vaazhl Tech Solutions`
- **From Email:** Your connected email (vaazhltechsolutions@gmail.com)

---

## Step 4: Get Your Credentials

After creating the templates, note down:

1. **Public Key** (from Account settings)
2. **Service ID** (from Email Services)
3. **Template ID for Notification** (contact_notification)
4. **Template ID for Auto-Reply** (contact_autoreply)

---

## Step 5: Update Environment Variables

Copy `.env.example` to `.env.local` and fill in your actual values:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_actual_public_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_actual_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_notification_template_id
NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID=your_autoreply_template_id
NEXT_PUBLIC_COMPANY_EMAIL=vaazhltechsolutions@gmail.com
```

---

## Template Variables Used

| Variable | Description |
|----------|-------------|
| `{{client_name}}` | Client's full name |
| `{{client_email}}` | Client's email address |
| `{{client_phone}}` | Client's phone number |
| `{{client_requirement}}` | Project details/requirements |
| `{{to_email}}` | Recipient email (dynamically set) |

---

## Testing

1. Fill out the contact form on the website
2. Submit the form
3. Check:
   - Vaazhl Tech inbox (vaazhltechsolutions@gmail.com) should receive the notification
   - Client's inbox should receive the auto-reply

---

## Troubleshooting

- **Emails not sending?** Check that your EmailJS service is properly connected
- **Templates not working?** Verify template IDs match exactly
- **Rate limits?** Free plan allows 200 emails/month

---

## Security Note

⚠️ **Important:** Never commit your actual EmailJS credentials to public repositories. Use environment variables or a `.env` file for production deployments.