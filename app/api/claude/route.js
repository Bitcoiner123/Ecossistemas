import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { messages, system, max_tokens } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-pro",
      systemInstruction: system || "",
      generationConfig: {
        maxOutputTokens: max_tokens || 1000,
      },
    });

    // Converte formato Anthropic → Gemini
    // Anthropic: [{role:"user"|"assistant", content:"..."}]
    // Gemini:    [{role:"user"|"model",      parts:[{text:"..."}]}]
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const lastMessage = messages[messages.length - 1];

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(lastMessage.content);
    const text = result.response.text();

    // Retorna no mesmo formato da Anthropic — frontend não precisa mudar nada
    return Response.json({
      content: [{ type: "text", text }],
    });
  } catch (error) {
    console.error("Gemini API error:", error);
    return Response.json(
      { error: error.message || "Erro interno" },
      { status: 500 }
    );
  }
}
