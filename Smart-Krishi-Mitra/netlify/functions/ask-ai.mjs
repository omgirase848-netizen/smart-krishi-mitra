
export default async (req) => {
    try {
        if (req.method !== "POST") {
            return Response.json(
                { error: "Only POST requests are allowed." },
                { status: 405 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return Response.json(
                { error: "AI API Key is not configured." },
                { status: 500 }
            );
        }

        const { question, answerLanguage } = await req.json();

        if (!question || typeof question !== "string" || question.trim().length < 2) {
            return Response.json(
                { error: "Please enter a valid question." },
                { status: 400 }
            );
        }

        const prompt = `
You are Smart Krishi Mitra, an agricultural AI assistant for Indian farmers.

Understand the farmer's question in any language, including Hinglish
and mixed Indian languages.

Answer in: ${answerLanguage || "the same language used by the farmer"}.

Support all 22 scheduled Indian languages and English whenever the
model can generate that language.

Rules:
1. Give clear, simple and useful farming guidance.
2. Understand follow-up questions using the conversation context provided.
3. Never invent weather, mandi prices or live soil data.
4. For pesticide and fertilizer advice, be cautious and recommend
   local agricultural expert guidance and label instructions.
5. If unsure, clearly say so.
6. Do not claim to be a human agricultural expert.

Farmer's question:
${question.trim()}
`;

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: prompt }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API error:", data);
            return Response.json(
                { error: "AI service is temporarily unavailable." },
                { status: 502 }
            );
        }

        const answer =
            data.candidates?.[0]?.content?.parts
                ?.map(part => part.text || "")
                .join("")
                .trim();

        if (!answer) {
            return Response.json(
                { error: "AI could not generate an answer." },
                { status: 502 }
            );
        }

        return Response.json({ answer });

    } catch (error) {
        console.error("AI Function Error:", error);

        return Response.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
};
