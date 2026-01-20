import express from "express";
import {
  getprodukterlaris,
  getorderpalingbanyak,
  getnilaiordermax,
  getbeliterbanyak,
  gettenprodukterlaris
} from "../controllers/orderscontrol.js";

const router = express.Router();

router.get("/orders/best-product-last-year", getprodukterlaris);
router.get("/orders/top-customers", getorderpalingbanyak);
router.get("/orders/top-order-value", getnilaiordermax);
router.get("/orders/top-item-buyers", getbeliterbanyak);
router.get("/orders/top-10-products", gettenprodukterlaris);

export default router;