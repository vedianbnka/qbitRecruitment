const router = require("express").Router();
const verifyJWT = require("../middleware/verifyJWT.middleware");
const {
  createProduct,
  getProducts,
} = require("../controllers/product.controller");
const upload = require("../config/multer");

router.post("/",verifyJWT, upload.single("photo"),createProduct);
router.get("/", getProducts);

module.exports = router;
