
const Marketplace = {

    // Get all products
    getProducts: function () {
        try {
            return JSON.parse(
                localStorage.getItem("skmProducts") || "[]"
            );
        } catch (error) {
            return [];
        }
    },

    // Add new product
    addProduct: function (product) {

        const farmer = Auth.getFarmer();

        if (!farmer) {
            return {
                success: false,
                message: "पहले लॉगिन करें।"
            };
        }

        if (
            !product.name ||
            !product.category ||
            !product.price
        ) {
            return {
                success: false,
                message: "सभी जरूरी जानकारी भरें।"
            };
        }

        const products = this.getProducts();

        const newProduct = {
            id: Date.now(),
            name: product.name,
            category: product.category,
            price: product.price,
            description: product.description || "",
            owner: farmer.name,
            village: farmer.village,
            mobile: farmer.mobile,
            createdAt: new Date().toISOString()
        };

        products.push(newProduct);

        localStorage.setItem(
            "skmProducts",
            JSON.stringify(products)
        );

        return {
            success: true,
            message: "सामान की जानकारी जोड़ दी गई।",
            data: newProduct
        };
    },

    // Search products
    search: function (keyword) {

        const products = this.getProducts();

        return products.filter(function (product) {

            const text = (
                product.name + " " +
                product.category + " " +
                product.village
            ).toLowerCase();

            return text.includes(keyword.toLowerCase());
        });
    },

    // Delete product
    deleteProduct: function (id) {

        const farmer = Auth.getFarmer();

        if (!farmer) return false;

        const products = this.getProducts();

        const updated = products.filter(function (product) {
            return !(
                product.id === id &&
                product.mobile === farmer.mobile
            );
        });

        localStorage.setItem(
            "skmProducts",
            JSON.stringify(updated)
        );

        return updated.length !== products.length;
    }

};

console.log("Marketplace Module Loaded");
