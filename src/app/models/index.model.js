import Brand from "./Brand.model.js";
import Category from "./Category.model.js";
import Product from "./Product.model.js";
import User from "./User.model.js";

const models = { User, Product, Category, Brand };
export const initCollections = async () => {
  for (const [name, model] of Object.entries(models)) {
    try {
      await model.createCollection();
      console.log(`✅ Collection '${model.collection.name}' created or already exists`);
    } catch (err) {
      console.warn(`⚠️ Could not create collection for ${name}:`, err.message);
    }
  }
};

export default models;
