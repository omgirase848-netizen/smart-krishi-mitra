
const Mandi = {

    // Supported crops
    getCrops: function () {
        return [
            "Soybean",
            "Wheat",
            "Cotton",
            "Rice",
            "Maize",
            "Gram",
            "Onion",
            "Tomato",
            "Sugarcane"
        ];
    },

    // Get mandi prices
    getPrices: async function (crop, state, district) {

        if (!crop || !state || !district) {
            return {
                success: false,
                message: "फसल, राज्य और जिला चुनें।"
            };
        }

        // Demo response until API connection
        return {
            success: true,
            crop: crop,
            state: state,
            district: district,
            prices: [],
            message: "Live मंडी भाव के लिए सरकारी डेटा API कनेक्ट करनी बाकी है।"
        };
    },

    // Search mandi
    search: function (prices, keyword) {

        if (!Array.isArray(prices)) return [];

        return prices.filter(function (item) {
            return (
                item.market &&
                item.market.toLowerCase().includes(
                    keyword.toLowerCase()
                )
            );
        });
    }

};

console.log("Mandi Module Loaded");
