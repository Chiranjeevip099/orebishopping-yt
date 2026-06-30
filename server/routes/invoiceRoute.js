import { Router } from "express";
import {
  createInvoice,
  getInvoices,
  getInvoice,
  deleteInvoice,
} from "../controllers/invoiceController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = Router();

// Create Invoice
router.post("/api/invoice/create", adminAuth, createInvoice);

// Get All Invoices
router.get("/api/invoice/list", adminAuth, getInvoices);

// Get Single Invoice
router.get("/api/invoice/:id", adminAuth, getInvoice);

// Delete Invoice
router.delete("/api/invoice/:id", adminAuth, deleteInvoice);

export default router;