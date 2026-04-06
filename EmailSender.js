// Task 5 - Email Sender
// Run: npm install nodemailer

const nodemailer = require("nodemailer");



const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "YOUR_EMAIL@gmail.com",   
    pass: "YOUR_APP_PASSWORD",     
  },
});

const mailOptions = {
  from: "YOUR_EMAIL@gmail.com",     
  to: "RECIPIENT_EMAIL@gmail.com",  
  subject: "Test Email from Node.js",
  text: "Hello! This email was sent using Node.js and Nodemailer.",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Email sent successfully! Response:", info.response);
  }
});