
const Auth = {

    // Get farmer information
    getFarmer: function () {
        const data = localStorage.getItem("skmFarmer");

        if (!data) return null;

        try {
            return JSON.parse(data);
        } catch (error) {
            return null;
        }
    },

    // Check login status
    isLoggedIn: function () {
        return this.getFarmer() !== null;
    },

    // Get farmer name
    getFarmerName: function () {
        const farmer = this.getFarmer();
        return farmer ? farmer.name : "Guest";
    },

    // Get farmer village
    getVillage: function () {
        const farmer = this.getFarmer();
        return farmer ? farmer.village : "";
    },

    // Get farmer mobile
    getMobile: function () {
        const farmer = this.getFarmer();
        return farmer ? farmer.mobile : "";
    },

    // Update farmer profile
    updateProfile: function (updatedData) {

        const farmer = this.getFarmer();

        if (!farmer) {
            return {
                success: false,
                message: "किसान लॉगिन नहीं है।"
            };
        }

        const updatedFarmer = {
            ...farmer,
            ...updatedData
        };

        localStorage.setItem(
            "skmFarmer",
            JSON.stringify(updatedFarmer)
        );

        return {
            success: true,
            message: "प्रोफाइल अपडेट हो गई।"
        };
    },

    // Logout
    logout: function () {
        localStorage.removeItem("skmFarmer");
        window.location.reload();
    }

};

console.log("Smart Krishi Mitra Auth Loaded");
