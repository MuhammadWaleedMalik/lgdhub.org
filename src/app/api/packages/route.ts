import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Package from '@/models/Package';
import { getTokenFromRequest, verifyToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { planName, billing, price, cardHolder, cardNumber, cardExpiry } = await req.json();

    if (!planName || !billing || !price || !cardHolder || !cardNumber || !cardExpiry) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const cardLast4 = cardNumber.slice(-4);

    await dbConnect();

    const pkg = await Package.create({
      userId: decoded.userId,
      userEmail: decoded.email,
      planName,
      billing,
      price,
      cardHolder,
      cardLast4,
      cardExpiry,
    });

    return NextResponse.json({ success: true, package: pkg });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    await dbConnect();

    const packages = await Package.find({ userId: decoded.userId }).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, packages });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
