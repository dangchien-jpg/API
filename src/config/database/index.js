import mongoose from "mongoose";
import { initCollections } from "../../app/models/index.model.js";
async function connect() {
    try {
        await mongoose.connect('mongodb://localhost:27017/data')
        console.log('Connect successfully!');
        await initCollections();
    } catch (error) {
        console.log('Connect fail!');
        console.log(error);
    }
}

export default {connect}