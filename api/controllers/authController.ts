// import { Request, Response } from "express";
// import User from "../models/User";

// export const register = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { name, email, password } = req.body;
//     const user = new User({ name, email, password });
//     await user.save();
//     res.status(200).json({ message: "User registered successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Registration failed", error });
//   }
// };

// export const login = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });

//     if (!user) {
//       res.status(401).json({ message: "User not found" });
//       return;
//     }

//     if (user.password !== password) {
//       res.status(401).json({ message: "Invalid password" });
//       return;
//     }

//     res.status(200).json({ message: "Login successful" });
//   } catch (error) {
//     res.status(500).json({ message: "Login failed", error });
//   }
// };

// //api/controllers/authController.ts
// import { Request, Response } from "express";
// import User from "../models/User";
// import { generateCode } from "../utils/generateCode";
// import { sendVerificationSMS } from "../services/smsService";

// // export const sendCode = async (req: Request, res: Response) => {
// //   try {
// //     const { mobile } = req.body;
// //     if (!mobile) return res.status(400).json({ message: "Mobile is required" });

// //     const code = generateCode();
// //     const expiry = new Date(
// //       Date.now() + Number(process.env.CODE_EXPIRY_MINUTES || 2) * 60000
// //     );

// //     const user = await User.findOneAndUpdate(
// //       { mobile },
// //       { code, codeExpiresAt: expiry, verified: false },
// //       { upsert: true, new: true }
// //     );

// //     await sendVerificationSMS(mobile, code);

// //     return res.status(200).json({
// //       message: "Verification code sent successfully",
// //       sandbox: process.env.NODE_ENV === "sandbox",
// //     });
// //   } catch (error: any) {
// //     res.status(500).json({ message: error.message });
// //   }
// // };

// export const sendCode = async (req: Request, res: Response) => {
//   try {
//     const { mobile } = req.body;
//     if (!mobile) return res.status(400).json({ message: "Mobile is required" });

//     const code = generateCode();
//     const expiry = new Date(
//       Date.now() + Number(process.env.CODE_EXPIRY_MINUTES || 2) * 60000
//     );

//     const user = await User.findOneAndUpdate(
//       { mobile },
//       { code, codeExpiresAt: expiry, verified: false },
//       { upsert: true, new: true }
//     );

//     // ارسال پیامک از طریق SMS.ir
//     await sendVerificationSMS(mobile, code);

//     const response: any = {
//       message: "Verification code sent successfully",
//       sandbox: process.env.NODE_ENV === "sandbox",
//     };

//     // در حالت توسعه یا سندباکس، کد را هم نمایش بده تا بتوانی تست کنی
//     if (process.env.NODE_ENV !== "production") {
//       response.debugCode = code;
//       console.log("🔢 Generated Code:", code);
//     }

//     return res.status(200).json(response);
//   } catch (error: any) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const verifyCode = async (req: Request, res: Response) => {
//   try {
//     const { mobile, code } = req.body;
//     console.log('req.body', req.body)
//     console.log('mobile', mobile)
//     console.log('code',code)
//     if (!mobile || !code)
//       return res.status(400).json({ message: "Mobile and code are required" });

//     const user = await User.findOne({ mobile });
//     console.log('user',user)
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (user.code !== code)
//       return res.status(400).json({ message: "Invalid code" });

//     if (user.codeExpiresAt && user.codeExpiresAt < new Date())
//       return res.status(400).json({ message: "Code expired" });

//     user.verified = true;
//     user.code = undefined;
//     user.codeExpiresAt = undefined;
//     await user.save();

//     return res.status(200).json({ message: "User verified successfully" });
//     console.log()
//   } catch (error: any) {
//     res.status(500).json({ message: error.message });
//   }
// };
// api/controllers/authController.ts
import { Request, Response } from "express";
import User from "../models/User";
import { generateCode } from "../utils/generateCode";
import { sendVerificationSMS } from "../services/smsService";
import {
  signAccessToken,
  generateRefreshToken,
} from "../services/tokenService";

const CODE_EXP_MIN = Number(process.env.CODE_EXPIRY_MINUTES || 2);

export const sendCode = async (req: Request, res: Response) => {
  try {
    const { mobile } = req.body;

    if (!mobile) return res.status(400).json({ message: "mobile is required" });

    // generate code (6-digit by default). اگر خواستی می‌تونی طول رو بدهی: generateCode(5)
    const code = generateCode(); 
    const expiry = new Date(Date.now() + CODE_EXP_MIN * 60 * 1000);

    const user = await User.findOneAndUpdate(
      { mobile },
      { code, codeExpiresAt: expiry, verified: false },
      { upsert: true, new: true }
    );

    // send via sms.ir (sandbox/dev friendly)
    try {
      await sendVerificationSMS(mobile, code);
    } catch (err) {
      console.error("SMS send failed:", err);
      if (process.env.NODE_ENV === "production") {
        return res.status(500).json({ message: "Failed to send SMS" });
      }
    }

    const payload: any = {
      message: "Verification code sent successfully",
      sandbox: process.env.NODE_ENV === "sandbox",
    };
    if (process.env.NODE_ENV !== "production") {
      payload.debugCode = code;
      console.log(`🔢 [DEV] OTP for ${mobile}: ${code}`);
    }

    return res.status(200).json(payload);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};

export const verifyCode = async (req: Request, res: Response) => {
  try {
    const { mobile, code } = req.body;
    if (!mobile || !code)
      return res.status(400).json({ message: "mobile and code are required" });

    const user = await User.findOne({ mobile });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.code || user.code !== code)
      return res.status(400).json({ message: "Invalid code" });

    if (user.codeExpiresAt && user.codeExpiresAt < new Date())
      return res.status(400).json({ message: "Code expired" });

    // clear OTP and set verified
    user.verified = true;
    user.code = undefined;
    user.codeExpiresAt = undefined;

    // create tokens
    // ensure user._id is string
    const userId = (user._id as unknown as { toString: () => string }).toString();

    // signAccessToken is async (returns Promise<string>) — await it
    const accessToken = await signAccessToken({ sub: userId, mobile: user.mobile });

    const refresh = await generateRefreshToken();

    // persist refresh hash in DB (ensure model has refreshTokens array)
    user.refreshTokens = user.refreshTokens || [];
    user.refreshTokens.push({
      tokenHash: refresh.hash,
      createdAt: new Date(),
      expiresAt: refresh.expiresAt,
    });

    await user.save();

    return res.status(200).json({
      message: "User verified successfully",
      accessToken,
      refreshToken: refresh.token,
      expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
};
