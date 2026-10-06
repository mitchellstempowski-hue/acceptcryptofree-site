const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Invalid request.' });
  }

  const body = req.body || {};
  // Honeypot
  if (body.website) return res.status(200).json({ ok: true });

  const name = String(body.name || '').slice(0, 120).trim();
  const business = String(body.business || '').slice(0, 160).trim();
  const email = String(body.email || '').slice(0, 160).trim();
  const phone = String(body.phone || '').slice(0, 40).trim();
  const message = String(body.message || '').slice(0, 4000).trim();

  if (!name || !message) {
    return res.status(400).json({ ok: false, error: 'Please include your name and a message.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.ZOHO_SMTP_USER,
      pass: process.env.ZOHO_SMTP_PASS,
    },
  });

  const text =
    'New contact form submission from AcceptCryptoFree.com\n\n' +
    'Name: ' + name + '\n' +
    'Business: ' + business + '\n' +
    'Email: ' + email + '\n' +
    'Phone: ' + phone + '\n\n' +
    'Message:\n' + message + '\n';

  try {
    await transporter.sendMail({
      from: 'AcceptCryptoFree.com <' + process.env.ZOHO_SMTP_USER + '>',
      to: 'mitchell@msecomllc.com',
      replyTo: email,
      subject: 'Website inquiry — AcceptCryptoFree.com' + (business ? ' (' + business + ')' : ''),
      text: text,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact form mail failed:', err && err.message);
    return res.status(500).json({ ok: false, error: 'Message could not be sent right now. Please email mitchell@msecomllc.com directly.' });
  }
};
