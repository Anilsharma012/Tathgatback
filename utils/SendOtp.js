const nodemailer = require('nodemailer');
require('dotenv').config();
const axios=require("axios")

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
    },
});

exports.sendOtpEmailUtil = async (email, otpCode) => {
    try {
        
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: 'Your OTP Code',
            text: `Your OTP code is: ${otpCode}. It will expire in 5 minutes.`,
        });

       
    } catch (error) {
        console.error('❌ Error sending OTP:', error);
    }
};


exports.sendOtpPhoneUtil = async (phoneNumber, otpCode) => {
    try {
      const payload = {
        api_key: process.env.KARIX_API_KEY, // Karix API Key from .env
        to: phoneNumber,
        sender: process.env.KARIX_SENDER_ID, // Karix Sender ID
        message: `Your OTP is ${otpCode}`
      };
  
      const response = await axios.post("https://alerts.karix.co/api/v1/message", payload, {
        headers: { "Content-Type": "application/json" }
      });
      
  
      console.log("✅ OTP Sent Successfully!", response.data);
    } catch (error) {
      console.error("❌ Error sending OTP:", error.response ? error.response.data : error);
    }
  };
  
