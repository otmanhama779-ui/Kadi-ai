export default async function handler(request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return Response.json({ error: "الرسالة مطلوبة" }, { status: 400 });
  }

  const token = process.env.GITHUB_MODELS_TOKEN;
  if (!token) {
    return Response.json(
      { error: "GITHUB_MODELS_TOKEN غير مُعد على الخادم" },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://models.github.ai/inference/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "أنت كادي، مساعد ذكي يتحدث العربية والإنجليزية بوضوح وود."
          },
          { role: "user", content: message }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "تعذر الاتصال بـ GitHub Models" },
        { status: response.status }
      );
    }

    const reply = data.choices?.[0]?.message?.content;
    if (!reply) {
      return Response.json({ error: "لم يرجع النموذج ردًا" }, { status: 502 });
    }

    return Response.json({ reply });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "خطأ غير متوقع" },
      { status: 502 }
    );
  }
}
