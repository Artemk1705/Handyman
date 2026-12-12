import { NextResponse } from "next/server";

export async function POST(request) {
  const lambdaUrl =
    process.env.ESTIMATE_LAMBDA_URL ||
    process.env.NEXT_PUBLIC_ESTIMATE_LAMBDA_URL;

  if (!lambdaUrl) {
    return NextResponse.json(
      {
        error:
          "Estimate endpoint is not configured yet. Please call us directly.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const upstream = await fetch(lambdaUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await upstream.json().catch(() => ({}));
    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("Estimate proxy error:", error);
    return NextResponse.json(
      { error: "Unable to send request right now. Please call us directly." },
      { status: 502 }
    );
  }
}
