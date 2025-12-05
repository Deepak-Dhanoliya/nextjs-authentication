import { connectDB } from "@/lib/db";
import { sendOtpEmail } from "@/lib/mailer";
import { consumeOtpLimit } from "@/lib/rateLimit";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const { name, email, password } = body;
  

  if (!email || !password || !name)
    return NextResponse.json({ error: "Missing Fields" }, { status: 400 });

  const limiterPassed = await consumeOtpLimit(email);

  if (!limiterPassed)
    return NextResponse.json({ error: "too many requests" }, { status: 429 });

  const existing = await User.findOne({ email });

  if (existing)
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 400 }
    );

  const hashed = await bcrypt.hash(password, 10);
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

  await User.create({ name, email, password: hashed, otp, otpExpiry });
  await sendOtpEmail(email, otp);
  return NextResponse.json({ message: "OTP sent" });
}
