
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");

const app = express();

console.log("Recipient:", process.env.TO_EMAIL);
console.log("Sender:", process.env.FROM_EMAIL);
console.log("API key loaded:", Boolean(process.env.RESEND_API_KEY));

const resend = new Resend(process.env.RESEND_API_KEY);

app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "https://oruma-events.vercel.app"
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Oruma Events Contact API is running!");
});

app.post("/api/contact", async (req, res) => {
    try {
        const { name, mobile, email, type, message, website } = req.body;

        if (website) {
            return res.status(400).json({
                error: "Spam protection triggered."
            });
        }

        if (
            !name?.trim() ||
            !mobile?.trim() ||
            !email?.trim() ||
            !message?.trim()
        ) {
            return res.status(400).json({
                error: "Please complete all required fields."
            });
        }

        if (
            !process.env.RESEND_API_KEY ||
            !process.env.FROM_EMAIL ||
            !process.env.TO_EMAIL
        ) {
            throw new Error("Email configuration is missing.");
        }

        const result = await resend.emails.send({
            from: process.env.FROM_EMAIL,
            to: process.env.TO_EMAIL,
            replyTo: email,
            subject: `New Oruma Enquiry: ${type || "General Enquiry"}`,
            text: `
New enquiry received from Oruma Events.

Name: ${name}
Mobile: ${mobile}
Email: ${email}
Enquiry Type: ${type || "General Enquiry"}

Message:
${message}
            `
        });

        console.log("RESEND RESULT:", result);

        if (result.error) {
            throw new Error(result.error.message);
        }

        console.log("EMAIL SENT ID:", result.data?.id);

        return res.json({
            success: true,
            message: "Enquiry email accepted by Resend."
        });

    } catch (error) {
        console.error("CONTACT API ERROR:", error);

        return res.status(500).json({
            success: false,
            error: error.message || "Unable to send enquiry."
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Oruma Events API running on port ${PORT}`);
});
