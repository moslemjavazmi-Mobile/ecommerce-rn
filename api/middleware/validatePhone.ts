// api/middleware/validatePhone.ts
import { Request, Response, NextFunction } from "express";
import { parsePhoneNumberFromString } from "libphonenumber-js";

export const validateMobile = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const mobile = req.body.mobile;
  if (!mobile) return res.status(400).json({ message: "mobile is required" });

  const pn = parsePhoneNumberFromString(mobile, "IR"); // default IR, adjust as needed
  if (!pn || !pn.isValid())
    return res.status(400).json({ message: "invalid mobile number" });

  req.body.mobile = pn.number; // normalized E.164
  next();
};
