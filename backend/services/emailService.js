import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: process.env.EMAIL_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendEmail({ to, subject, html }) {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  });
}

export async function sendPasswordResetEmail(email, token) {
  const resetUrl = `${process.env.FRONTEND_RESET_PASSWORD_URL}?token=${token}`;

  const html = `
    <p>مرحباً،</p>
    <p>لقد طلبت إعادة تعيين كلمة المرور.</p>
    <p>اضغط على الرابط التالي لإعادة التعيين (صالح لمدة 15 دقيقة):</p>
    <p><a href="${resetUrl}">${resetUrl}</a></p>
    <p>إذا لم تطلب ذلك، تجاهل هذه الرسالة.</p>
  `;

  await sendEmail({
    to: email,
    subject: "إعادة تعيين كلمة المرور",
    html,
  });
}

export async function sendEmailVerification(email, token) {
  const verifyUrl = `${process.env.FRONTEND_VERIFY_EMAIL_URL}?token=${token}`;

  const html = `
    <p>مرحباً،</p>
    <p>يرجى تفعيل بريدك الإلكتروني بالضغط على الرابط التالي:</p>
    <p><a href="${verifyUrl}">${verifyUrl}</a></p>
    <p>الرابط صالح لمدة 24 ساعة.</p>
  `;

  await sendEmail({
    to: email,
    subject: "تفعيل البريد الإلكتروني",
    html,
  });
}
