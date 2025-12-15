const router = require("express").Router();
const verifyJWT = require("../middleware/verifyJWT.middleware");

const {
  createCategory,
  getCategories,
} = require("../controllers/category.controller");

router.post("/", verifyJWT, createCategory);
router.get("/", getCategories);

module.exports = router;
