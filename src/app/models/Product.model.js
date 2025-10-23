import mongoose from "mongoose";
import slugify from "slugify";
import mongooseDelete from "mongoose-delete";

const Schema = mongoose.Schema

const Product = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    thumbnail: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
    },
    brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Brand"
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    status: {
        type: Boolean
    },
    slug: {
        type: String,
        unique: true
    }
},{
    timestamps: true
})

Product.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

Product.plugin(mongooseDelete, {
    deletedAt: true,
    overrideMethods: 'all'
})
Product.set('autoCreate',true)
export default mongoose.model('Product',Product)