import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  phone: string;
  otp?: string;
  otpExpire?: Date;
  isVerified: boolean;
}

const userSchema = new Schema<IUser>({
  phone: {
    type: String,
    required: true,
    unique: true
  },
  otp: String,
  otpExpire: Date,
  isVerified: {
    type: Boolean,
    default: false
  }
});

export const User = model<IUser>("User", userSchema);
