const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: parseInt(process.env.MAIL_PORT),
  auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
});

exports.sendEmail = async (to, subject, text) => {
  await transporter.sendMail({
    from: `GoApply <${process.env.MAIL_USER}>`,
    to,
    subject,
    text,
  });
};
