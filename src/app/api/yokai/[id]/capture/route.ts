import { NextResponse } from 'next/server';
import { CaptureYokaiResponseSchema } from '@/shared/api/types';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id || typeof id !== 'string') {
    return NextResponse.json(
      {
        success: false,
        message: 'Неверный ID духа',
      },
      { status: 400 }
    );
  }

  const shouldFail = Math.random() < 0.3;

  if (shouldFail) {
    return NextResponse.json(
      {
        success: false,
        message: 'Дух оказал сопротивление и сбежал!',
      },
      { status: 500 }
    );
  }

  const response = CaptureYokaiResponseSchema.parse({
    success: true,
    message: `Дух ${id} успешно пойман!`,
  });

  return NextResponse.json(response);
}

