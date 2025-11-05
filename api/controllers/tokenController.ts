// api/controllers/tokenController.ts
import { Request, Response } from "express";
import User from "../models/User";
import {
  verifyRefreshTokenHash,
  generateRefreshToken,
  signAccessToken,
} from "../services/tokenService";

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken)
      return res.status(400).json({ message: "refreshToken required" });

    // find user with any matching refreshToken hash
    const user = await User.findOne({
      "refreshTokens.tokenHash": { $exists: true },
    });
    if (!user)
      return res.status(401).json({ message: "Invalid refresh token" });

    // iterate tokens and compare
    let matchedIndex = -1;
    for (let i = 0; i < (user.refreshTokens || []).length; i++) {
      const rt = user.refreshTokens[i];
      const ok = await verifyRefreshTokenHash(refreshToken, rt.tokenHash);
      if (ok) {
        matchedIndex = i;
        break;
      }
    }
    if (matchedIndex === -1)
      return res.status(401).json({ message: "Invalid refresh token" });

    // remove old refresh token (rotate)
    user.refreshTokens.splice(matchedIndex, 1);
    const newRefresh = await generateRefreshToken();
    user.refreshTokens.push({
      tokenHash: newRefresh.hash,
      createdAt: new Date(),
      expiresAt: newRefresh.expiresAt,
    });
    await user.save();

    const accessToken = signAccessToken({ sub: user._id, mobile: user.mobile });

    return res.json({ accessToken, refreshToken: newRefresh.token });
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken)
      return res.status(400).json({ message: "refreshToken required" });

    const user = await User.findOne({
      "refreshTokens.tokenHash": { $exists: true },
    });
    if (!user) return res.status(200).json({ message: "OK" });

    // remove matching token by comparing hashes
    user.refreshTokens = await Promise.all(
      (user.refreshTokens || []).filter(
        async (rt) =>
          !(await verifyRefreshTokenHash(refreshToken, rt.tokenHash))
      )
    );
    await user.save();

    return res.status(200).json({ message: "Logged out" });
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};
