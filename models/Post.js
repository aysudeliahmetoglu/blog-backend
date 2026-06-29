const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Başlık zorunludur"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "İçerik zorunludur"],
    },
    author: {
      type: String,
      default: "Anonim",
    },
    slug: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

postSchema.pre("save", function () {
    if (!this.slug) {
      this.slug = this.title
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "");
    }
  });

module.exports = mongoose.model("Post", postSchema);