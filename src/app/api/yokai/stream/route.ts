import { NextResponse } from 'next/server';

const yokaiIds = ['1', '2', '3', '4', '5'];
const threatLevels = ['Low', 'Medium', 'High', 'Critical'] as const;

export async function GET() {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const randomId = yokaiIds[Math.floor(Math.random() * yokaiIds.length)];
        const randomThreatLevel =
          threatLevels[Math.floor(Math.random() * threatLevels.length)];

        const data = JSON.stringify({
          type: 'threat-level-update',
          id: randomId,
          threatLevel: randomThreatLevel,
        });

        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
      }, 5000);

      return () => {
        clearInterval(interval);
        controller.close();
      };
    },
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}



