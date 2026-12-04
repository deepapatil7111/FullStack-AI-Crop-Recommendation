
import express from "express";
import jwt from "jsonwebtoken";
import crypto from "crypto";

import User from "../models/User.js";
import { adminAuth } from "../config/firebaseAdmin.js";
import { sendOTPEmail } from "../config/emailService.js";

const router = express.Router();

// ======================================
// GENERATE JWT TOKEN
// ======================================

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

// ======================================
// OTP HELPERS
// ======================================

const generateOTP = () => {
    return crypto.randomInt(100000, 1000000).toString();
};

const hashOTP = (otp) => {
    return crypto.createHash("sha256").update(otp).digest("hex");
};

const verifyOTP = (otp, savedHash) => {
    const submittedHash = Buffer.from(hashOTP(String(otp)), "hex");
    const storedHash = Buffer.from(savedHash, "hex");

    return (
        submittedHash.length === storedHash.length &&
        crypto.timingSafeEqual(submittedHash, storedHash)
    );
};

// ======================================
// SEND REGISTRATION OTP
// ======================================

router.post("/register", async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name?.trim() || !email?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        let user = await User.findOne({
            email: normalizedEmail
        });

        if (user && (user.emailVerified || user.firebaseUid)) {
            return res.status(409).json({
                success: false,
                message: "Email already registered. Please log in."
            });
        }

        if (
            user?.otpLastSentAt &&
            Date.now() - user.otpLastSentAt.getTime() < 60000
        ) {
            return res.status(429).json({
                success: false,
                message: "Please wait 60 seconds before requesting another OTP."
            });
        }

        const otp = generateOTP();

        if (user) {
            user.name = name.trim();
            user.password = undefined;
        } else {
            user = new User({
                name: name.trim(),
                email: normalizedEmail
            });
        }

        user.emailVerified = false;
        user.emailOtpHash = hashOTP(otp);
        user.emailOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
        user.otpAttempts = 0;
        user.otpLastSentAt = new Date();

        await user.save();

        await sendOTPEmail(normalizedEmail, otp);

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully. Please check your Gmail."
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send verification email. Please try again later."
        });
    }
});

// ======================================
// VERIFY REGISTRATION OTP
// ======================================

router.post("/verify-otp", async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !/^\d{6}$/.test(String(otp || ""))) {
            return res.status(400).json({
                success: false,
                message: "Enter your email and valid six-digit OTP."
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Registration not found. Please register again."
            });
        }

        if (user.emailVerified) {
            return res.status(400).json({
                success: false,
                message: "Email is already verified. Please log in."
            });
        }

        if (!user.emailOtpHash || !user.emailOtpExpires) {
            return res.status(400).json({
                success: false,
                message: "No active OTP found. Please register again."
            });
        }

        if (user.emailOtpExpires.getTime() < Date.now()) {
            user.emailOtpHash = null;
            user.emailOtpExpires = null;
            await user.save();

            return res.status(400).json({
                success: false,
                message: "OTP expired. Please register again."
            });
        }

        if (user.otpAttempts >= 5) {
            return res.status(429).json({
                success: false,
                message: "Too many incorrect attempts. Please register again."
            });
        }

        if (!verifyOTP(otp, user.emailOtpHash)) {
            user.otpAttempts += 1;
            await user.save();

            return res.status(400).json({
                success: false,
                message: "Incorrect OTP. Please try again."
            });
        }

        user.emailVerified = true;
        user.emailOtpHash = null;
        user.emailOtpExpires = null;
        user.otpAttempts = 0;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Email verified successfully! You can now log in."
        });

    } catch (error) {
        console.error("Registration OTP error:", error.message);

        return res.status(500).json({
            success: false,
            message: "OTP verification failed."
        });
    }
});

// ======================================
// SEND LOGIN OTP
// ======================================

router.post("/login-otp", async (req, res) => {
    try {
        const { email } = req.body;

        if (!email?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Email is required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user || !user.emailVerified) {
            return res.status(404).json({
                success: false,
                message: "Verified account not found. Please register first."
            });
        }

        if (
            user.otpLastSentAt &&
            Date.now() - user.otpLastSentAt.getTime() < 60000
        ) {
            return res.status(429).json({
                success: false,
                message: "Please wait 60 seconds before requesting another OTP."
            });
        }

        const otp = generateOTP();

        user.emailOtpHash = hashOTP(otp);
        user.emailOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
        user.otpAttempts = 0;
        user.otpLastSentAt = new Date();

        await user.save();

        await sendOTPEmail(normalizedEmail, otp);

        return res.status(200).json({
            success: true,
            message: "Login OTP sent successfully. Check your Gmail."
        });

    } catch (error) {
        console.error("Login OTP error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to send login OTP."
        });
    }
});

// ======================================
// VERIFY LOGIN OTP
// ======================================

router.post("/verify-login-otp", async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !/^\d{6}$/.test(String(otp || ""))) {
            return res.status(400).json({
                success: false,
                message: "Enter your email and valid six-digit OTP."
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user || !user.emailVerified) {
            return res.status(404).json({
                success: false,
                message: "Verified account not found."
            });
        }

        if (!user.emailOtpHash || !user.emailOtpExpires) {
            return res.status(400).json({
                success: false,
                message: "No active login OTP. Request a new OTP."
            });
        }

        if (user.emailOtpExpires.getTime() < Date.now()) {
            user.emailOtpHash = null;
            user.emailOtpExpires = null;
            await user.save();

            return res.status(400).json({
                success: false,
                message: "OTP expired. Request a new OTP."
            });
        }

        if (user.otpAttempts >= 5) {
            return res.status(429).json({
                success: false,
                message: "Too many incorrect attempts. Request a new OTP."
            });
        }

        if (!verifyOTP(otp, user.emailOtpHash)) {
            user.otpAttempts += 1;
            await user.save();

            return res.status(400).json({
                success: false,
                message: "Incorrect OTP. Please try again."
            });
        }

        user.emailOtpHash = null;
        user.emailOtpExpires = null;
        user.otpAttempts = 0;

        await user.save();

        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login OTP verification error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Login verification failed."
        });
    }
});

// ======================================
// GOOGLE LOGIN - FIREBASE
// ======================================

router.post("/google", async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: "Firebase ID token is required"
            });
        }

        const decodedToken = await adminAuth.verifyIdToken(idToken);

        if (!decodedToken.email || !decodedToken.email_verified) {
            return res.status(401).json({
                success: false,
                message: "A verified Google email is required"
            });
        }

        const email = decodedToken.email.toLowerCase();

        let user = await User.findOne({
            $or: [
                { firebaseUid: decodedToken.uid },
                { email: email }
            ]
        });

        if (user) {
            if (
                user.firebaseUid &&
                user.firebaseUid !== decodedToken.uid
            ) {
                return res.status(409).json({
                    success: false,
                    message: "This email is linked to another Google account"
                });
            }

            user.firebaseUid = decodedToken.uid;
            user.photoURL = decodedToken.picture || user.photoURL || "";
            user.emailVerified = true;

            if (!user.name) {
                user.name = decodedToken.name || "AgroSmart User";
            }

            await user.save();

        } else {
            user = new User({
                name: decodedToken.name || "AgroSmart User",
                email,
                firebaseUid: decodedToken.uid,
                photoURL: decodedToken.picture || "",
                emailVerified: true
            });

            await user.save();
        }

        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            message: "Google login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                photoURL: user.photoURL
            }
        });

    } catch (error) {
        console.error("Google authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Google authentication failed"
        });
    }
});

export default router;
