# ⚡ Quick Configuration Reference

## 🔧 Files to Edit After EmailJS Setup

### 1️⃣ File: `index.html`
**Line to find:** (around line 8-10)
```javascript
publicKey: "YOUR_PUBLIC_KEY", // Replace with your EmailJS public key
```

**Replace with:**
```javascript
publicKey: "your_actual_public_key", // Get this from EmailJS Account → General
```

---

### 2️⃣ File: `script.js`
**Line to find:** (around line 155)
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```

**Replace with:**
```javascript
emailjs.send('service_xxxxx', 'template_xxxxx', templateParams)
```
*(Replace with your actual Service ID and Template ID from EmailJS)*

---

## 📋 Where to Get These Values

| Value | Where to Find It |
|-------|------------------|
| **Public Key** | EmailJS Dashboard → Account → General |
| **Service ID** | EmailJS Dashboard → Email Services → Your service |
| **Template ID** | EmailJS Dashboard → Email Templates → Your template |

---

## 🎯 Email Template Settings in EmailJS

**Template Subject:**
```
New Message from {{from_name}} - {{subject}}
```

**Template Content:**
```
From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
Sent from Portfolio Contact Form
```

**To Email:**
```
bagayan.johnwilmer.timaan@gmail.com
```

---

## ✅ After Configuration

1. Save all files
2. Refresh your browser (Ctrl + F5)
3. Test the contact form
4. Check bagayan.johnwilmer.timaan@gmail.com for the test email

---

## 🆘 Quick Test

Send a test message with:
- **Name:** Test User
- **Email:** test@example.com
- **Subject:** Test Message
- **Message:** Testing portfolio contact form

You should receive an email at **bagayan.johnwilmer.timaan@gmail.com** within seconds!

---

**Done? Delete this file and EMAIL_SETUP_GUIDE.md once everything works! 🎉**
