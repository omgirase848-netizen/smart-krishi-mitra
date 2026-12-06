
const Weather = {

    // Get weather information
    getWeather: async function (city) {

        if (!city || !city.trim()) {
            return {
                success: false,
                message: "कृपया गाँव या शहर का नाम डालें।"
            };
        }

        // Demo weather data
        return {
            success: true,
            city: city,
            temperature: "--",
            condition: "मौसम API कनेक्ट नहीं है",
            rainfall: "--",
            windSpeed: "--",
            humidity: "--",
            forecast: [],
            message: "Live मौसम देखने के लिए Weather API जोड़नी बाकी है।"
        };
    },

    // Weather advice
    getAdvice: function (condition) {

        const weather = condition.toLowerCase();

        if (weather.includes("rain")) {
            return "बारिश की संभावना हो तो खेत में जल निकासी की व्यवस्था रखें।";
        }

        if (weather.includes("sun")) {
            return "तेज धूप में फसल की नमी पर ध्यान दें।";
        }

        if (weather.includes("cloud")) {
            return "बादल वाले मौसम में मौसम अपडेट देखते रहें।";
        }

        return "खेती के काम से पहले स्थानीय मौसम की जानकारी जरूर देखें।";
    }

};

console.log("Weather Module Loaded");
