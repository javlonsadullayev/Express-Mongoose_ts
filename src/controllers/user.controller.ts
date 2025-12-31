import { Request, Response } from "express";
import { User } from "../models/User";
import { generateOTP } from "../utils/otp";
import { hashOTP, compareOTP } from "../utils/hash";

export const sendOTP = async (req: Request, res: Response) => {
  const { phone } = req.body;

  let user = await User.findOne({ phone });
  if (!user) user = await User.create({ phone });

  const otp = generateOTP();
  const hashedOTP = await hashOTP(otp);

  user.otp = hashedOTP;
  user.otpExpire = new Date(Date.now() + 5 * 60 * 1000); // 5 minut
  await user.save();

  console.log("OTP (test uchun):", otp);

  res.json({ message: "OTP yuborildi" });
};


export const verifyOTP = async (req: Request, res: Response) => {
    const { phone, otp } = req.body;
  
    const user = await User.findOne({ phone });
    if (!user || !user.otp) {
      return res.status(400).json({ message: "OTP topilmadi" });
    }
  
    if (user.otpExpire! < new Date()) {
      return res.status(400).json({ message: "OTP eskirgan" });
    }
  
    const isValid = await compareOTP(otp, user.otp);
    if (!isValid) {
      return res.status(400).json({ message: "OTP xato" });
    }
  
   
    await user.save();
  
    res.json({ message: "2FA muvaffaqiyatli" });
  };
  