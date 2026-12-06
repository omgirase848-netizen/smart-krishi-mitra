
const Schemes = {

    getSchemes: function () {

        return [
            {
                name: "PM-KISAN",
                description: "पात्र किसानों को आर्थिक सहायता देने वाली सरकारी योजना।",
                website: "https://pmkisan.gov.in/"
            },
            {
                name: "Pradhan Mantri Fasal Bima Yojana",
                description: "पात्र किसानों के लिए फसल बीमा योजना।",
                website: "https://pmfby.gov.in/"
            },
            {
                name: "Kisan Credit Card",
                description: "किसानों को कृषि जरूरतों के लिए बैंकिंग सुविधा।",
                website: "https://www.myscheme.gov.in/"
            },
            {
                name: "Soil Health Card",
                description: "मिट्टी की जांच और पोषक तत्वों की जानकारी।",
                website: "https://soilhealth.dac.gov.in/"
            },
            {
                name: "Agriculture Schemes",
                description: "केंद्र और राज्य सरकार की कृषि योजनाओं की जानकारी।",
                website: "https://www.myscheme.gov.in/"
            }
        ];

    },

    search: function (keyword) {

        return this.getSchemes().filter(function (scheme) {

            return (
                scheme.name.toLowerCase().includes(
                    keyword.toLowerCase()
                ) ||
                scheme.description.toLowerCase().includes(
                    keyword.toLowerCase()
                )
            );

        });

    },

    getOfficialWebsite: function (index) {

        const schemes = this.getSchemes();

        if (!schemes[index]) return null;

        return schemes[index].website;

    }

};

console.log("Government Schemes Module Loaded");
