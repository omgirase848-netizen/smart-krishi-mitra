
const Community = {

    getPosts: function () {
        try {
            return JSON.parse(
                localStorage.getItem("skmCommunity") || "[]"
            );
        } catch (error) {
            return [];
        }
    },

    // Create a post
    addPost: function (content) {

        const farmer = Auth.getFarmer();

        if (!farmer) {
            return {
                success: false,
                message: "पहले लॉगिन करें।"
            };
        }

        if (!content || content.trim().length < 3) {
            return {
                success: false,
                message: "कृपया अपना सवाल या जानकारी लिखें।"
            };
        }

        const posts = this.getPosts();

        const newPost = {
            id: Date.now(),
            farmerName: farmer.name,
            village: farmer.village,
            content: content.trim(),
            comments: [],
            createdAt: new Date().toISOString()
        };

        posts.unshift(newPost);

        localStorage.setItem(
            "skmCommunity",
            JSON.stringify(posts)
        );

        return {
            success: true,
            message: "आपकी पोस्ट प्रकाशित हो गई।"
        };
    },

    // Add comment
    addComment: function (postId, comment) {

        const farmer = Auth.getFarmer();

        if (!farmer || !comment || comment.trim().length < 2) {
            return false;
        }

        const posts = this.getPosts();

        const post = posts.find(function (item) {
            return item.id === postId;
        });

        if (!post) return false;

        post.comments.push({
            farmerName: farmer.name,
            text: comment.trim(),
            createdAt: new Date().toISOString()
        });

        localStorage.setItem(
            "skmCommunity",
            JSON.stringify(posts)
        );

        return true;
    }

};

console.log("Community Module Loaded");
