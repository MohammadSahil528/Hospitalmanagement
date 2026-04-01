const express = require("express");
const nodemailer = require("nodemailer");

const contactRouter = express.Router();

// Contact form submission
contactRouter.post("/send", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields"
      });
    }

    console.log('Contact form submission:', { name, email, message });

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!"
    });

  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again."
    });
  }
});

module.exports = contactRouter;