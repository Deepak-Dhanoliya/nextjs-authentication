import { connectDB } from "@/lib/db";
import { signToken } from "@/lib/jwt";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  await connectDB();
  const { email, otp } = await req.json();
  const user = await User.findOne({ email });
  if (!user)
    return NextResponse.json({ error: "user not found" }, { status: 404 });

  if (!user.otp || user.otp !== otp)
    return NextResponse.json({ error: "Invalid otp" }, { status: 400 });
  if (user.otpExpiry && user.otpExpiry < new Date())
    return NextResponse.json({ error: "OTP expired" }, { status: 400 });

  user.isVarified= true;
  user.otp = undefined as any;
  user.otpExpiry = undefined as any;
  await user.save();

  const token = signToken({ userId: user._id });

  // set HttpOnly cookie
  const res = NextResponse.json({ message: "Verified" });
  res.cookies.delete("token");
  return res;
}
