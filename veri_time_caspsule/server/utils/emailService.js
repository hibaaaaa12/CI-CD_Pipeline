const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send email function
exports.sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: `Time Capsule <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(" Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error(" Email sending error:", error);
    throw error;
  }
};

// Send unlock reminder
exports.sendUnlockReminder = async (user, unlockDate) => {
  const subject = " Your Time Capsule Letters Are Ready!";
  const text = `Hi ${user.username},\n\nYour time capsule letters are now unlocked and ready to read!\n\nVisit the website to view your letters from the past.\n\nBest regards,\nTime Capsule Team`;
  const html = `
    <h2>Hi ${user.username}! </h2>
    <p>Your time capsule letters are now <strong>unlocked</strong> and ready to read!</p>
    <p>Remember what you wrote to yourself and Verivery? It's time to find out!</p>
    <a href="${process.env.CLIENT_URL}/timer/${user._id}" style="display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px;">View Your Letters</a>
    <p>Best regards,<br>Time Capsule Team</p>
  `;

  return this.sendEmail({
    to: user.email,
    subject,
    text,
    html,
  });
};

// Send broadcast message (for admins)
exports.sendBroadcast = async (users, subject, message) => {
  const emailPromises = users.map((user) =>
    this.sendEmail({
      to: user.email,
      subject: subject,
      text: message,
      html: `<p>${message}</p>`,
    })
  );

  return Promise.allSettled(emailPromises);
};
