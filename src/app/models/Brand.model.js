import mongoose from "mongoose";

const Schema = mongoose.Schema
const Brand = new Schema({
    name: {
        type: String,
        required: true
    }
})
Brand.set('autoCreate',true)
export default mongoose.model('Brand', Brand)