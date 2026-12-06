
const Machinery = {

    // Available machinery
    getListings: function () {
        try {
            return JSON.parse(
                localStorage.getItem("skmMachinery") || "[]"
            );
        } catch (error) {
            return [];
        }
    },

    // Add new machinery
    addListing: function (machine) {

        const farmer = Auth.getFarmer();

        if (!farmer) {
            return {
                success: false,
                message: "पहले किसान लॉगिन करें।"
            };
        }

        if (
            !machine.name ||
            !machine.type ||
            !machine.price ||
            !machine.village
        ) {
            return {
                success: false,
                message: "सभी जरूरी जानकारी भरें।"
            };
        }

        const listings = this.getListings();

        const newMachine = {
            id: Date.now(),
            name: machine.name,
            type: machine.type,
            price: machine.price,
            village: machine.village,
            owner: farmer.name,
            mobile: farmer.mobile,
            available: true,
            createdAt: new Date().toISOString()
        };

        listings.push(newMachine);

        localStorage.setItem(
            "skmMachinery",
            JSON.stringify(listings)
        );

        return {
            success: true,
            message: "मशीन की जानकारी सेव हो गई।",
            data: newMachine
        };
    },

    // Search machinery
    search: function (keyword) {

        const listings = this.getListings();

        return listings.filter(function (machine) {

            const searchText = (
                machine.name + " " +
                machine.type + " " +
                machine.village
            ).toLowerCase();

            return searchText.includes(
                keyword.toLowerCase()
            );
        });
    },

    // Delete machinery
    deleteListing: function (id) {

        const farmer = Auth.getFarmer();

        if (!farmer) return false;

        const listings = this.getListings();

        const updated = listings.filter(function (machine) {
            return !(
                machine.id === id &&
                machine.mobile === farmer.mobile
            );
        });

        localStorage.setItem(
            "skmMachinery",
            JSON.stringify(updated)
        );

        return updated.length !== listings.length;
    }

};

console.log("Machinery Module Loaded");
