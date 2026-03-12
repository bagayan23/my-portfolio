# 📧 Email Contact Form Setup Guide

Your contact form is now configured to send emails to **bagayan.johnwilmer.timaan@gmail.com**

## 🚀 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (it's FREE - 200 emails/month)
3. Sign up with your Google account or email

### Step 2: Add Email Service

1. In EmailJS dashboard, click **"Email Services"**
2. Click **"Add New Service"**
3. Choose **"Gmail"** (recommended since you have a Gmail address)
4. Click **"Connect Account"** and authorize with your Gmail (bagayan.johnwilmer.timaan@gmail.com)
5. Copy the **Service ID** (looks like `service_xxxxx`)

### Step 3: Create Email Template

1. Click **"Email Templates"** in the dashboard
2. Click **"Create New Template"**
3. **Template Name:** Portfolio Contact Form
4. **Template Content:**

```
Subject: New Message from {{from_name}} - {{subject}}

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

5. Set **"To email"** to: `bagayan.johnwilmer.timaan@gmail.com`
6. Click **"Save"**
7. Copy the **Template ID** (looks like `template_xxxxx`)

### Step 4: Get Your Public Key

1. Go to **"Account"** → **"General"**
2. Copy your **Public Key** (looks like a long string of characters)

### Step 5: Update Your Website

Open `c:\portfolio\index.html` and replace:

```javascript
publicKey: "YOUR_PUBLIC_KEY", // Replace with your EmailJS public key
```

With your actual public key:

```javascript
publicKey: "your_actual_public_key_here",
```

Open `c:\portfolio\script.js` and replace:

```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

With your actual IDs:

```javascript
emailjs.send('service_xxxxx', 'template_xxxxx', templateParams)
```

### Step 6: Test Your Form

1. Open `index.html` in your browser
2. Navigate to the **Contact** section
3. Fill out the form and click **"Send Message"**
4. Check your email at **bagayan.johnwilmer.timaan@gmail.com**

---

## 🎯 Alternative: Simple Mailto Link (No Setup Required)

If you don't want to set up EmailJS, the form automatically falls back to opening your default email client. The form will work, but it requires the visitor to have an email client installed.

---

## ✅ What's Already Done

✓ Skills updated to focus on:
  - Data Encoding & Management
  - File & Document Management
  - School Forms & Documentation

✓ Contact form configured to send to: bagayan.johnwilmer.timaan@gmail.com

✓ Form validation and error handling

✓ Success and error messages

✓ Professional email template structure

---

## 🛠️ Troubleshooting

**Problem:** Form shows "Failed to send message"
- **Solution:** Make sure you replaced YOUR_SERVICE_ID and YOUR_TEMPLATE_ID in script.js

**Problem:** No email received
- **Solution:** Check your spam folder. Also verify the "To email" in EmailJS template is correct.

**Problem:** "EmailJS is not defined" error
- **Solution:** Make sure you have internet connection so the EmailJS SDK can load from CDN

---

## 📝 Summary of Changes

### Skills Section Updated:
- **Data Encoding & Management**: Data Entry, Excel, Database Management, Quality Control
- **File & Document Management**: File Organization, Cloud Storage, Document Scanning, Records
- **School Forms & Documentation**: Form Design, MS Word, Google Forms, PDF Editing

### Contact Form:
- Sends emails to: **bagayan.johnwilmer.timaan@gmail.com**
- Includes sender name, email, subject, and message
- Shows success/error feedback
- Falls back to mailto link if EmailJS unavailable

---

## 🔄 Future Enhancements (Optional)

- Add file attachment capability
- Add auto-reply to sender
- Integrate with Google Sheets for logging messages
- Add CAPTCHA for spam protection
- Set up custom domain email

---

**Need Help?** 
- EmailJS Documentation: https://www.emailjs.com/docs/
- Video Tutorial: Search "EmailJS tutorial" on YouTube

**Your form is ready to receive messages! 🎉**
