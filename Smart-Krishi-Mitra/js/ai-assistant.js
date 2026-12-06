
const KrishiAI = {

    // Ask farming question
    ask: async function (question) {

        if (!question || question.trim().length < 3) {
            return "कृपया अपना सवाल सही तरीके से लिखें।";
        }

        const q = question.toLowerCase();

        // Basic demo guidance
        if (q.includes("soybean") || q.includes("सोयाबीन")) {
            return "सोयाबीन की अच्छी पैदावार के लिए सही समय पर बुवाई, खेत में उचित जल निकासी और नियमित फसल निरीक्षण जरूरी है। स्थानीय कृषि विशेषज्ञ से अपने क्षेत्र की सलाह लें।";
        }

        if (q.includes("wheat") || q.includes("गेहूं") || q.includes("गेहूँ")) {
            return "गेहूँ की खेती में मिट्टी की तैयारी, सही बुवाई का समय और जरूरत के अनुसार सिंचाई महत्वपूर्ण हैं।";
        }

        if (q.includes("cotton") || q.includes("कपास")) {
            return "कपास की फसल में खरपतवार नियंत्रण, जल निकासी और कीटों की नियमित निगरानी करें।";
        }

        if (q.includes("water") || q.includes("पानी") || q.includes("सिंचाई")) {
            return "सिंचाई का समय मिट्टी, फसल की अवस्था और मौसम पर निर्भर करता है। खेत में पानी जमा न होने दें।";
        }

        if (q.includes("fertilizer") || q.includes("खाद")) {
            return "खाद का चयन मिट्टी की जांच और फसल की जरूरत के अनुसार करें। बिना जांच के अधिक खाद का इस्तेमाल न करें।";
        }

        return "आपका सवाल प्राप्त हुआ है। यह अभी Demo Assistant है। वास्तविक AI जवाबों के लिए सुरक्षित AI API जोड़ना बाकी है।";
    },

    // Get supported languages
    getLanguages: function () {
        return [
            "Hindi",
            "Marathi",
            "English",
            "Gujarati",
            "Punjabi",
            "Bengali",
            "Tamil",
            "Telugu",
            "Kannada",
            "Malayalam",
            "Odia",
            "Urdu",
            "Assamese",
            "Nepali"
        ];
    }

};

console.log("Krishi AI Module Loaded");
