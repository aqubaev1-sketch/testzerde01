// app/api/chat/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 👇 ВСТАВЬТЕ СЮДА ВАШ URL ИЗ N8N (узел Webhook -> Production URL)
    // const N8N_WEBHOOK_URL = 'https://n8n.lessonstudy.asia/webhook/testssssgenerao0';
    const N8N_WEBHOOK_URL = 'https://jsodod.app.n8n.cloud/webhook/testssgeneration00';

    const res = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Ошибка при запросе к n8n' },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}