const { Product, Category } = require('../models');
const { Op } = require('sequelize');

const createProduct = async (req, res) => {
  try{
    const { name, price, categoryId } = req.body;
    const filePath = req.file
      ? req.file.path.replace(/\\/g, "/") // 
      : null;
    const newProduct = await Product.create({ name, price, categoryId, photo: filePath });
    res.status(201).json(newProduct);
  }
  catch(err){
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
const getProducts = async (req, res) => {
  try {
    const {categoryId, maxPrice} = req.query;
    const filter = {};
    if (categoryId) {
      filter.categoryId = categoryId;
    }
    if (maxPrice) {
      filter.price = { [Op.lte]: maxPrice };
    }
    const products = await Product.findAll({
        where: filter,
        include: {
            model: Category,
            attributes: ['id','name']
        },
    });
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}
module.exports = {
  createProduct,
    getProducts
};