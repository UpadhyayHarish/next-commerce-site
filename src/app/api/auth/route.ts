import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body as { email?: string; password?: string };

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    id: "user_1",
    name: "Alex Rivera",
    email,
    token: "mock-session-token",
  });
}
