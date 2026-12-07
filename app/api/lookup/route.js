import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { chatId } = await request.json();

    if (!chatId || !/^-?\d+$/.test(String(chatId))) {
      return NextResponse.json({
        status: false,
        message: "Invalid Chat ID"
      }, { status: 400 });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;

    if (!token) {
      return NextResponse.json({
        status: false,
        message: "Bot token not configured"
      }, { status: 500 });
    }

    const response = await fetch(
      `https://api.telegram.org/bot${token}/getChat?chat_id=${encodeURIComponent(chatId)}`,
      { cache: "no-store" }
    );

    const data = await response.json();

    if (!data.ok) {
      return NextResponse.json({
        status: false,
        message: data.description || "Lookup failed"
      });
    }

    return NextResponse.json({
      developer: "@RolexBot00",
      status: true,
      result: {
        msg: "Details fetched successfully",
        chat_id: String(data.result.id),
        type: data.result.type,
        title: data.result.title || null,
        username: data.result.username || null
      }
    });

  } catch (error) {
    return NextResponse.json({
      status: false,
      message: "Internal server error"
    }, { status: 500 });
  }
}
