
const Labour = {

    getWorkers: function () {
        try {
            return JSON.parse(
                localStorage.getItem("skmLabour") || "[]"
            );
        } catch (error) {
            return [];
        }
    },

    addWorker: function (worker) {

        const farmer = Auth.getFarmer();

        if (!farmer) {
            return {
                success: false,
                message: "पहले लॉगिन करें।"
            };
        }

        if (
            !worker.name ||
            !worker.work ||
            !worker.village
        ) {
            return {
                success: false,
                message: "नाम, काम और गाँव की जानकारी जरूरी है।"
            };
        }

        const workers = this.getWorkers();

        const newWorker = {
            id: Date.now(),
            name: worker.name,
            work: worker.work,
            village: worker.village,
            district: worker.district || "",
            mobile: worker.mobile || "",
            availability: worker.availability || "Available",
            createdAt: new Date().toISOString()
        };

        workers.push(newWorker);

        localStorage.setItem(
            "skmLabour",
            JSON.stringify(workers)
        );

        return {
            success: true,
            message: "काम की जानकारी जोड़ दी गई।"
        };
    },

    search: function (keyword) {

        const workers = this.getWorkers();

        return workers.filter(function (worker) {

            const text = (
                worker.name + " " +
                worker.work + " " +
                worker.village + " " +
                worker.district
            ).toLowerCase();

            return text.includes(
                keyword.toLowerCase()
            );
        });
    }

};

console.log("Labour Module Loaded");
