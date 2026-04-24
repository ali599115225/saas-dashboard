// backend/utils/emailTemplates.js

export function welcomeTemplate(user) {
  return {
    subject: "Welcome to Our Platform 🎉",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>Welcome, ${user.name}!</h2>
        <p>We're excited to have you with us.</p>
      </div>
    `,
  };
}

export function loginAlertTemplate(user, ip) {
  return {
    subject: "New Login Alert",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>New Login Detected</h2>
        <p>Hello ${user.name},</p>
        <p>A new login was detected from IP:</p>
        <h3>${ip}</h3>
        <p>If this wasn't you, please reset your password immediately.</p>
      </div>
    `,
  };
}

export function resetPasswordTemplate(user, code) {
  return {
    subject: "Reset Your Password",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>Password Reset Code</h2>
        <p>Hello ${user.name},</p>
        <p>Your reset code is:</p>
        <h1>${code}</h1>
        <p>This code expires in 10 minutes.</p>
      </div>
    `,
  };
}

export function verifyEmailTemplate(user, code) {
  return {
    subject: "Verify Your Email",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>Email Verification</h2>
        <p>Hello ${user.name},</p>
        <p>Your verification code is:</p>
        <h1>${code}</h1>
        <p>This code expires in 10 minutes.</p>
      </div>
    `,
  };
}

export function passwordChangedTemplate(user) {
  return {
    subject: "Your Password Was Changed",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>Password Changed Successfully</h2>
        <p>Hello ${user.name},</p>
        <p>This is a confirmation that your password has been changed.</p>
        <p>If you did NOT perform this action, please reset your password immediately.</p>
      </div>
    `,
  };
}

export function twoFactorToggledTemplate(user, enabled) {
  return {
    subject: enabled
      ? "Two-Factor Authentication Enabled"
      : "Two-Factor Authentication Disabled",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>Two-Factor Authentication Update</h2>
        <p>Hello ${user.name},</p>
        <p>Your Two-Factor Authentication has been <strong>${enabled ? "enabled" : "disabled"}</strong>.</p>
        <p>If you did NOT perform this action, please secure your account immediately.</p>
      </div>
    `,
  };
}
