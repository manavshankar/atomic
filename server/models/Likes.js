const LikeSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        componentId: { type: mongoose.Schema.Types.ObjectId, ref: "Component", required: true },
        createdAt: { type: Date, default: Date.now }
    }
);

module.exports = mongoose.model("Like", LikeSchema);
