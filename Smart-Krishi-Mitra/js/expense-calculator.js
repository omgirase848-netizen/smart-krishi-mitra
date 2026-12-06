
const ExpenseCalculator = {

    calculate: function (expenses, expectedIncome) {

        const items = [
            "seeds",
            "fertilizer",
            "labor",
            "machinery",
            "irrigation",
            "other"
        ];

        let totalExpense = 0;

        items.forEach(function (item) {
            const amount = Number(expenses[item]) || 0;

            if (amount < 0) {
                throw new Error("खर्च की राशि शून्य से कम नहीं हो सकती।");
            }

            totalExpense += amount;
        });

        const income = Number(expectedIncome) || 0;

        if (income < 0) {
            throw new Error("आय की राशि शून्य से कम नहीं हो सकती।");
        }

        const profit = income - totalExpense;

        return {
            totalExpense: totalExpense,
            expectedIncome: income,
            estimatedProfit: profit,
            status: profit >= 0 ? "Profit" : "Loss"
        };
    },

    formatRupees: function (amount) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(amount);
    }

};

console.log("Expense Calculator Loaded");
