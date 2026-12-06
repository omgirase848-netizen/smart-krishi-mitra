
const KrishiAI = {

    ask: async function (question) {

        if (!question || question.trim().length < 3) {
            return "कृपया अपना सवाल सही तरीके से लिखें।";
        }

        const languageCode = Language.getCurrentLanguage();

        const languageNames = {
            hi: "Hindi",
            mr: "Marathi",
            en: "English",
            gu: "Gujarati",
            pa: "Punjabi",
            bn: "Bengali",
            ta: "Tamil",
            te: "Telugu",
            kn: "Kannada",
            ml: "Malayalam",
            or: "Odia",
            ur: "Urdu",
            as: "Assamese",
            ne: "Nepali"
        };

        const answerLanguage = languageNames[languageCode] || "Hindi";

        try {
            const response = await fetch(
                "https://smart-krishi-backend.giraseom88.workers.dev/api/ask",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: question.trim(),
                        answerLanguage: answerLanguage
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.error("Backend Error:", data);
                return "AI सेवा में समस्या: " +
                    (data.error || "कृपया बाद में कोशिश करें।");
            }

            return data.answer ||
                "माफ़ कीजिए, अभी जवाब नहीं मिल पाया।";

        } catch (error) {
            console.error("Connection Error:", error);
            return "Backend से संपर्क नहीं हो पाया। कृपया इंटरनेट जाँचें।";
        }
    },

    getLanguages: function () {
        return [
            "Hindi", "Marathi", "English", "Gujarati",
            "Punjabi", "Bengali", "Tamil", "Telugu",
            "Kannada", "Malayalam", "Odia", "Urdu",
            "Assamese", "Nepali"
        ];
    }
};

console.log("Krishi AI Module Loaded - Gemini Backend Connected");
