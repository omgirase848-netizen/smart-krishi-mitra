
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const featureArea = document.getElementById("featureArea");

const farmerName = document.getElementById("farmerName");
const village = document.getElementById("village");
const mobile = document.getElementById("mobile");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const features = {
    machinery: {
        title: "🚜 Machinery Rental",
        description: "Tractor, Harvester, Rotavator और दूसरे कृषि उपकरण किराये पर खोजें या अपनी मशीन किराये पर दें।"
    },
    ai: {
        title: "🤖 AI Krishi Assistant",
        description: "खेती, फसल, खाद और सिंचाई से जुड़े सवाल पूछें। AI सेवा जोड़ने के बाद जवाब मिलेंगे।"
    },
    weather: {
        title: "🌦️ Weather",
        description: "अपने गाँव और जिले का मौसम तथा बारिश की जानकारी देखें। Live Weather API अभी जोड़नी बाकी है।"
    },
    mandi: {
        title: "📈 Mandi Rates",
        description: "अलग-अलग मंडियों में फसलों के बाजार भाव देखें। Live Mandi API अभी जोड़नी बाकी है।"
    },
    soil: {
        title: "🧪 Soil Information",
        description: "मिट्टी की जानकारी, Soil Health और फसल के सुझाव प्राप्त करें।"
    },
    guide: {
        title: "🌱 Crop Guide",
        description: "गेहूँ, धान, सोयाबीन, कपास और दूसरी फसलों की जानकारी प्राप्त करें।"
    },
    marketplace: {
        title: "🛒 Agriculture Marketplace",
        description: "बीज, खाद, स्प्रे मशीन और खेती के दूसरे सामान की जानकारी देखें।"
    },
    community: {
        title: "👨‍🌾 Farmer Community",
        description: "दूसरे किसानों से जुड़ें, सवाल पूछें और खेती के अनुभव साझा करें।"
    }
};

// Login
loginBtn.addEventListener("click", function () {

    const name = farmerName.value.trim();
    const villageName = village.value.trim();
    const phone = mobile.value.trim();

    if (!name || !villageName || !phone) {
        document.getElementById("loginMessage").textContent =
            "कृपया सभी जानकारी भरें।";
        return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        document.getElementById("loginMessage").textContent =
            "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर डालें।";
        return;
    }

    const farmer = {
        name: name,
        village: villageName,
        mobile: phone
    };

    localStorage.setItem("skmFarmer", JSON.stringify(farmer));

    showDashboard(farmer);
});

// Dashboard
function showDashboard(farmer) {

    loginSection.hidden = true;
    dashboard.hidden = false;
    featureArea.hidden = true;

    document.getElementById("helloFarmer").textContent =
        "नमस्ते " + farmer.name + " जी! 🌾";
}

// Logout
logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("skmFarmer");

    dashboard.hidden = true;
    featureArea.hidden = true;
    loginSection.hidden = false;

    farmerName.value = "";
    village.value = "";
    mobile.value = "";
});

// Open feature
function openFeature(feature) {

    const selected = features[feature];
document.getElementById("aiChatBox").hidden = (feature !== "ai");
    if (!selected) return;
document.getElementById("aiChatBox").hidden = (feature !== "ai");
    featureArea.hidden = false;
    document.getElementById("featureTitle").textContent =
        selected.title;

    document.getElementById("featureDescription").textContent =
        selected.description;

    window.scrollTo({
        top: featureArea.offsetTop - 20,
        behavior: "smooth"
    });
}

// Close feature
function closeFeature() {
    featureArea.hidden = true;
}

// Restore previous demo session
window.addEventListener("DOMContentLoaded", function () {

    const savedFarmer = localStorage.getItem("skmFarmer");

    if (savedFarmer) {
        try {
            showDashboard(JSON.parse(savedFarmer));
        } catch (error) {
            localStorage.removeItem("skmFarmer");
        }
    }
});// AI Chat Assistant
const aiSendBtn = document.getElementById("aiSendBtn");
const aiQuestion = document.getElementById("aiQuestion");
const chatMessages = document.getElementById("chatMessages");

aiSendBtn.addEventListener("click", async function () {

    const question = aiQuestion.value.trim();

    if (!question) {
        alert("कृपया अपना सवाल लिखें।");
        return;
    }

    const userMessage = document.createElement("p");
    userMessage.textContent = "आप: " + question;
    chatMessages.appendChild(userMessage);

    aiQuestion.value = "";

    const botMessage = document.createElement("p");
    botMessage.textContent = "AI जवाब तैयार कर रहा है...";
    chatMessages.appendChild(botMessage);

    try {
        const answer = await KrishiAI.ask(question);
        botMessage.textContent = "AI: " + answer;
    } catch (error) {
        botMessage.textContent = "अभी जवाब नहीं मिल पाया।";
        console.error(error);
    }
});

