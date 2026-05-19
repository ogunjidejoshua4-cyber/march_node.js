mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "title is required"],
        minlength: [3, "Title must have at least 3 characters"],
        maxlength: [100, "Title must not be more than 100 Characters"],
        trim: true,
    },
 
  description: {
    type: String,
    required: [true, "description is required"],
    minlength: [12, "Description must have at least 3 characters"],
    maxlength: [300, "Description must not be more than 100 Characters"],
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
  },
  category: {
    type: String,
    required: [true, "category is required"],
    enum: ["electronics", "clothing", "books", "home", "beauty"],
  },
  image: {
    type: String,
    required: [true, "imageUrl is required"],
  },
   publicId: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("product", productSchema);