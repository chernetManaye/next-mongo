import { NextResponse } from "next/server";

import { connectMongoose } from "@/lib/mongoose";
import { User } from "@/models/user";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ hello: "world" });
}

export async function POST(req: Request) {
  try {
    await connectMongoose();

    const body = await req.json();

    const user = await User.create({
      name: body.name,
      email: body.email,
    });

    return NextResponse.json(user);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        message: "Failed",
        error,
      },
      {
        status: 500,
      },
    );
  }
}
