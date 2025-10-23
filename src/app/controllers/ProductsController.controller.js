import ProductModel from "../models/Product.model.js";
import CategoryModel from "../models/Category.model.js";
import BrandModel from "../models/Brand.model.js";

class ProductsController {

  // [GET] /products/show
  async show(req, res, next) {
    try {
      const productList = await ProductModel.find()
      res.json(productList)
    } catch (error) {}
  }

  // [GET] /products/:slug
  async showDetail(req, res, next) {
    try {
      const product = await ProductModel.findOne({slug: req.params.slug})
      res.json(product)
    } catch (error) {}
  }

  // [POST] /products/store
  async store(req, res, next) {
    try {
      const { name, description, brand, category, price, status, thumbnail } = req.body;
      const checkBrandId = await BrandModel.findById(brand);
      if (!checkBrandId) {
        return res.status(400).json({
        success: false,
        message: "Brand not found. Please create brand first or check brand id.",
        });
      }
      const checkCategoryId = await CategoryModel.findById(category);
      if (!checkCategoryId) {
        return res.status(400).json({
        success: false,
        message: "Category not found. Please create category first or check category id.",
        });
      }
      const newProduct = new ProductModel({
        name,
        description,
        brand,
        category,
        price,
        status,
        thumbnail,
      });
      await newProduct.save();
      res.json({
        success: true,
        message: "Product created successfully",
        data: newProduct,
      });
    } catch (error) {
      console.error(error);
      res.status(400).send(error);
    }
  }

  // [PUT] /products/update/:id
  async update(req, res, next) {
    try {
      const { name, description, brand, category, price, status, thumbnail } = req.body;
      const checkBrandId = await BrandModel.findById(brand);
      if (!checkBrandId) {
        return res.status(400).json({
        success: false,
        message: "Brand not found. Please create brand first or check brand id.",
        });
      }
      const checkCategoryId = await CategoryModel.findById(category);
      if (!checkCategoryId) {
        return res.status(400).json({
        success: false,
        message: "Category not found. Please create category first or check category id.",
        });
      }
      const newProduct = {
        name,
        description,
        brand,
        category,
        price,
        status,
        thumbnail,
      };
      await ProductModel.updateOne({_id: req.params.id}, newProduct);
      res.json({
        success: true,
        message: "Product update successfully",
        data: newProduct,
      });
    } catch (error) {
      console.error(error);
    }
  }

    //[DELETE] products/destroy/:id
    async destroy(req, res, next) {
        try {
            await ProductModel.delete({_id: req.params.id})
            res.json({
                success: true,
                message: 'Product deleted successfully'
            })
        } catch (error) {
            console.error(error);
        }
    }

     //[DELETE] products/:id/force-destroy
    async forceDestroy(req, res, next) {
        try {
            await ProductModel.deleteOne({_id: req.params.id})
            res.json({
                success: true,
                message: 'Product force deleted successfully'
            })
        } catch (error) {
            console.error(error);
        }
    }

    //[PATCH] products/:id/restore
    async restore(req, res, next) {
        try {
            await ProductModel.restore({_id: req.params.id})
            res.json({
                success: true,
                message: 'Product restored successfully'
            })
        } catch (error) {
            console.error(error);
        }
    }
}
export default new ProductsController();
