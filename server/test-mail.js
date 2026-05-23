import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "avanishupadhyay720@email.com",
    pass: "nvuoljtrccmeggag",
  },
});

async function test() {
  try {
    const info = await transporter.sendMail({
      from: "avanishupadhyay720@email.com",
      to: "avanishupadhyay633@email.com",
      subject: "SMTP Test",
      text: "If you receive this, SMTP is working.",
    });

    console.log("SUCCESS:", info.response);
  } catch (err) {
    console.error("ERROR:", err);
  }
}

test();