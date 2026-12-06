
const Language = {

    languages: [
        { code: "hi", name: "हिंदी" },
        { code: "mr", name: "मराठी" },
        { code: "en", name: "English" },
        { code: "gu", name: "ગુજરાતી" },
        { code: "pa", name: "ਪੰਜਾਬੀ" },
        { code: "bn", name: "বাংলা" },
        { code: "ta", name: "தமிழ்" },
        { code: "te", name: "తెలుగు" },
        { code: "kn", name: "ಕನ್ನಡ" },
        { code: "ml", name: "മലയാളം" },
        { code: "or", name: "ଓଡ଼ିଆ" },
        { code: "ur", name: "اردو" },
        { code: "as", name: "অসমীয়া" },
        { code: "ne", name: "नेपाली" }
    ],

    getLanguages: function () {
        return this.languages;
    },

    getCurrentLanguage: function () {
        return localStorage.getItem("skmLanguage") || "hi";
    },

    setLanguage: function (code) {

        const exists = this.languages.some(function (lang) {
            return lang.code === code;
        });

        if (!exists) {
            return {
                success: false,
                message: "यह भाषा उपलब्ध नहीं है।"
            };
        }

        localStorage.setItem("skmLanguage", code);

        return {
            success: true,
            message: "Language preference saved."
        };
    },

    // Translation dictionary
    translations: {
        hi: {
            home: "होम",
            login: "लॉगिन",
            logout: "लॉगआउट",
            machinery: "मशीनरी किराया",
            weather: "मौसम",
            mandi: "मंडी भाव",
            crops: "फसल जानकारी"
        },
        mr: {
            home: "मुख्यपृष्ठ",
            login: "लॉगिन",
            logout: "लॉगआउट",
            machinery: "यंत्र भाड्याने",
            weather: "हवामान",
            mandi: "बाजारभाव",
            crops: "पीक माहिती"
        },
        en: {
            home: "Home",
            login: "Login",
            logout: "Logout",
            machinery: "Machinery Rental",
            weather: "Weather",
            mandi: "Mandi Rates",
            crops: "Crop Information"
        }
    },

    translate: function (key) {

        const lang = this.getCurrentLanguage();

        const dictionary =
            this.translations[lang] ||
            this.translations.en;

        return dictionary[key] || key;
    }

};

console.log("Language Module Loaded");
