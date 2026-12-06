
const CropGuide = {

    getCrops: function () {
        return [
            {
                name: "Soybean",
                hindi: "सोयाबीन",
                season: "Kharif",
                details: "सोयाबीन की खेती के लिए अच्छी जल निकासी वाली मिट्टी जरूरी है।"
            },
            {
                name: "Wheat",
                hindi: "गेहूँ",
                season: "Rabi",
                details: "गेहूँ की खेती में सही समय पर बुवाई और सिंचाई महत्वपूर्ण है।"
            },
            {
                name: "Cotton",
                hindi: "कपास",
                season: "Kharif",
                details: "कपास की फसल में कीटों की नियमित निगरानी जरूरी है।"
            },
            {
                name: "Rice",
                hindi: "धान",
                season: "Kharif",
                details: "धान की खेती में पानी का उचित प्रबंधन जरूरी है।"
            },
            {
                name: "Maize",
                hindi: "मक्का",
                season: "Kharif / Rabi",
                details: "मक्का की फसल में उचित पोषण और खरपतवार नियंत्रण जरूरी है।"
            },
            {
                name: "Gram",
                hindi: "चना",
                season: "Rabi",
                details: "चना की खेती में जल निकासी और मिट्टी की नमी का ध्यान रखें।"
            },
            {
                name: "Onion",
                hindi: "प्याज",
                season: "Rabi",
                details: "प्याज की खेती में उचित सिंचाई और भंडारण महत्वपूर्ण है।"
            },
            {
                name: "Tomato",
                hindi: "टमाटर",
                season: "Multiple Seasons",
                details: "टमाटर की फसल में पौधों की नियमित देखभाल करें।"
            }
        ];
    },

    getCropDetails: function (cropName) {

        const crops = this.getCrops();

        const crop = crops.find(function (item) {
            return (
                item.name.toLowerCase() === cropName.toLowerCase() ||
                item.hindi === cropName
            );
        });

        return crop || {
            message: "इस फसल की जानकारी उपलब्ध नहीं है।"
        };
    }

};

console.log("Crop Guide Module Loaded");
