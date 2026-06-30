import invoiceModel from "../models/invoiceModel.js";
import orderModel from "../models/orderModel.js";

// Create Invoice
const createInvoice = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    const invoice = new invoiceModel({
      invoiceNumber: `INV-${Date.now()}`,
      orderId: order._id,
      customerName: order.address?.firstName || "Customer",
      customerEmail: order.address?.email || "",
      products: order.items,
      amount: order.amount,
      paymentStatus: order.payment ? "Paid" : "Pending",
    });

    await invoice.save();

    res.json({
      success: true,
      message: "Invoice created successfully",
      invoice,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Invoices
const getInvoices = async (req, res) => {
  try {
    const invoices = await invoiceModel.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      invoices,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Invoice
const getInvoice = async (req, res) => {
  try {
    const invoice = await invoiceModel.findById(req.params.id);

    res.json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Invoice
const deleteInvoice = async (req, res) => {
  try {
    await invoiceModel.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Invoice deleted",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export {
  createInvoice,
  getInvoices,
  getInvoice,
  deleteInvoice,
};