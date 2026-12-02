import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let body: { text?: unknown };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "请求体不是合法的 JSON" }, { status: 400 });
  }

  const text = typeof body.text === "string" ? body.text : "";

  if (!text.trim()) {
    return NextResponse.json({ success: false, error: "请输入有效文本" }, { status: 400 });
  }

  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const characters = trimmed.length;
  const lines = trimmed.split(/\r?\n/).filter((line) => line.trim()).length;
  const charactersNoSpaces = trimmed.replace(/\s/g, "").length;
  const sentences = (trimmed.match(/[.!?。！？]+/g) ?? []).length || (words > 0 ? 1 : 0);
  const minutes = Math.max(1, Math.ceil(words / 200));

  return NextResponse.json({
    success: true,
    result: {
      words,
      characters,
      lines,
      charactersNoSpaces,
      sentences,
      readingTime: `约 ${minutes} 分钟`,
    },
  });
}
