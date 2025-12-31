import bcrypt from "bcryptjs";

export const hashOTP = async (otp: string) => {
  return bcrypt.hash(otp, 10);
};

export const compareOTP = async (otp: string, hashed: string) => {
  return bcrypt.compare(otp, hashed);
};
