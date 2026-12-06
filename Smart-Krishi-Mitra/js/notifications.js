
const Notifications = {

    getAll: function () {
        try {
            return JSON.parse(
                localStorage.getItem("skmNotifications") || "[]"
            );
        } catch (error) {
            return [];
        }
    },

    add: function (title, message, type) {

        if (!title || !message) {
            return {
                success: false,
                message: "सूचना का शीर्षक और जानकारी जरूरी है।"
            };
        }

        const notifications = this.getAll();

        const notification = {
            id: Date.now(),
            title: title,
            message: message,
            type: type || "general",
            read: false,
            createdAt: new Date().toISOString()
        };

        notifications.unshift(notification);

        localStorage.setItem(
            "skmNotifications",
            JSON.stringify(notifications)
        );

        return {
            success: true,
            data: notification
        };
    },

    markAsRead: function (id) {

        const notifications = this.getAll();

        const item = notifications.find(function (n) {
            return n.id === id;
        });

        if (!item) return false;

        item.read = true;

        localStorage.setItem(
            "skmNotifications",
            JSON.stringify(notifications)
        );

        return true;
    },

    getUnreadCount: function () {
        return this.getAll().filter(function (n) {
            return !n.read;
        }).length;
    },

    clearAll: function () {
        localStorage.removeItem("skmNotifications");
        return true;
    }

};

console.log("Notifications Module Loaded");
