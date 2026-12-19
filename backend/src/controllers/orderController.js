import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';
import { validationResult } from 'express-validator';
import PDFDocument from 'pdfkit';

export const createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { sessionId, customer, items, shippingAddress, billingAddress, notes, paymentMethod } = req.body;

    let orderItems = items;
    if (!orderItems || orderItems.length === 0) {
      const query = req.user ? { user: req.user._id } : { sessionId };
      if (!query.sessionId && !query.user) {
        return res.status(400).json({ success: false, error: 'Session ID required' });
      }
      const cart = await Cart.findOne(query).populate('items.product');
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ success: false, error: 'Cart is empty' });
      }
      orderItems = cart.items.map(item => ({
        product: item.product._id,
        designCode: item.designCode,
        name: item.name,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
        image: item.image
      }));
    }

    let subtotal = 0;
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(400).json({ success: false, error: `Product ${item.designCode} not found` });
      }

      const sizeOption = product.sizes.find(s => s.size === item.size);
      if (!sizeOption) {
        return res.status(400).json({ success: false, error: `Size ${item.size} not available for ${item.designCode}` });
      }

      if (sizeOption.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          error: `Only ${sizeOption.stock} pieces available for ${item.designCode} in size ${item.size}`
        });
      }

      if (item.quantity < product.moq) {
        return res.status(400).json({
          success: false,
          error: `Minimum order quantity for ${item.designCode} is ${product.moq} pieces`
        });
      }

      subtotal += item.price * item.quantity;
    }

    const shippingCost = subtotal >= 500 ? 0 : 25;
    const tax = subtotal * 0.2;
    const total = subtotal + shippingCost + tax;

    const orderData = {
      customer: {
        ...customer,
        address: shippingAddress || customer.address
      },
      billingAddress: billingAddress || null,
      items: orderItems,
      subtotal,
      shippingCost,
      tax,
      total,
      currency: 'GBP',
      paymentMethod: paymentMethod || 'invoice',
      notes
    };

    if (req.user) {
      orderData.user = req.user._id;
      orderData.customer.email = req.user.email;
      orderData.customer.name = req.user.name;
    }

    const order = await Order.create(orderData);

    const query = req.user ? { user: req.user._id } : { sessionId };
    if (query.sessionId || query.user) {
      await Cart.findOneAndUpdate(query, { items: [] });
    }

    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { 'sizes.$[elem].stock': -item.quantity }
      }, {
        arrayFilters: [{ 'elem.size': item.size }]
      });
    }

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, customerEmail } = req.query;

    const query = {};
    if (req.user && req.user.role !== 'admin') {
      query.user = req.user._id;
    } else {
      if (status) query.status = status;
      if (customerEmail) query['customer.email'] = customerEmail;
    }

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      orders,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const query = { _id: req.params.id };
    if (req.user && req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const order = await Order.findOne(query).lean();

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getOrderByNumber = async (req, res) => {
  try {
    const query = { orderNumber: req.params.orderNumber };
    if (req.user && req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const order = await Order.findOne(query).lean();

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status, trackingNumber, notes } = req.body;

    const query = { _id: req.params.id };
    if (req.user && req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const order = await Order.findOneAndUpdate(
      query,
      {
        status,
        trackingNumber,
        notes,
        ...(status === 'shipped' && { shippedAt: new Date() }),
        ...(status === 'delivered' && { deliveredAt: new Date() })
      },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    const query = { _id: req.params.id };
    if (req.user && req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const order = await Order.findOneAndUpdate(
      query,
      { paymentStatus },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;

    const query = { user: req.user._id };
    if (status) query.status = status;

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      orders,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const downloadInvoice = async (req, res) => {
  try {
    const query = { _id: req.params.id };
    if (req.user && req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const order = await Order.findOne(query).populate('items.product').lean();

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    // Generate PDF
    const doc = new PDFDocument({ margin: 50 });
    const filename = `KKT-Invoice-${order.orderNumber}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    doc.pipe(res);

    // Header
    doc.fontSize(28).fillColor('#6B1A2A').text('KESAR KREATION THREADS', 50, 50);
    doc.fontSize(10).fillColor('#666').text('Handcrafted Embroidered Cushion Covers', 50, 85);
    doc.fontSize(9).fillColor('#999').text('Wholesale Supplier to UK Boutiques', 50, 100);
    doc.moveDown();

    // Invoice details
    doc.fontSize(14).fillColor('#6B1A2A').text('INVOICE', 50, 130);
    doc.fontSize(10).fillColor('#333');
    doc.text(`Invoice Number: ${order.orderNumber}`, 50, 160);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString('en-GB')}`, 50, 175);
    doc.text(`Status: ${order.status.toUpperCase()}`, 50, 190);
    doc.text(`Payment Method: ${order.paymentMethod || 'Bank Transfer'}`, 50, 205);
    doc.moveDown();

    // Bill to
    doc.fontSize(12).fillColor('#6B1A2A').text('BILL TO:', 50, 240);
    doc.fontSize(10).fillColor('#333');
    const billing = order.billingAddress || order.customer;
    doc.text(`${billing.name || billing.firstName + ' ' + billing.lastName}`, 50, 260);
    doc.text(`${billing.boutiqueName || ''}`, 50, 275);
    doc.text(`${billing.address?.street || ''}`, 50, 290);
    doc.text(`${billing.address?.city || ''}, ${billing.address?.postcode || ''}`, 50, 305);
    doc.text(`${billing.address?.country || 'United Kingdom'}`, 50, 320);
    doc.text(`Email: ${billing.email || ''}`, 50, 335);
    doc.text(`Phone: ${billing.phone || ''}`, 50, 350);
    doc.moveDown();

    // Ship to
    if (order.shippingAddress) {
      doc.fontSize(12).fillColor('#6B1A2A').text('SHIP TO:', 350, 240);
      doc.fontSize(10).fillColor('#333');
      doc.text(`${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`, 350, 260);
      doc.text(`${order.shippingAddress.street}`, 350, 275);
      doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.postcode}`, 350, 290);
      doc.text(`${order.shippingAddress.country}`, 350, 305);
      doc.moveDown();
    }

    // Table header
    let yPos = 380;
    doc.fontSize(10).fillColor('#6B1A2A');
    doc.text('DESCRIPTION', 50, yPos);
    doc.text('SIZE', 300, yPos);
    doc.text('QTY', 370, yPos);
    doc.text('UNIT PRICE', 420, yPos);
    doc.text('TOTAL', 520, yPos);
    doc.moveTo(50, yPos + 15).lineTo(550, yPos + 15).strokeColor('#C8A951').strokeWidth(1).stroke();
    yPos += 25;

    // Items
    doc.fontSize(9).fillColor('#333');
    order.items.forEach((item, index) => {
      if (yPos > 700) {
        doc.addPage();
        yPos = 50;
      }
      doc.text(item.name || item.designCode, 50, yPos, { width: 240 });
      doc.text(item.size, 300, yPos);
      doc.text(item.quantity.toString(), 370, yPos);
      doc.text(`£${item.price.toFixed(2)}`, 420, yPos);
      doc.text(`£${(item.price * item.quantity).toFixed(2)}`, 520, yPos);
      yPos += 20;
    });

    doc.moveTo(50, yPos).lineTo(550, yPos).strokeColor('#C8A951').strokeWidth(1).stroke();
    yPos += 20;

    // Totals
    doc.fontSize(10).fillColor('#333');
    doc.text('Subtotal:', 420, yPos);
    doc.text(`£${order.subtotal.toFixed(2)}`, 520, yPos);
    yPos += 20;

    doc.text('Shipping:', 420, yPos);
    doc.text(order.shippingCost === 0 ? 'Free' : `£${order.shippingCost.toFixed(2)}`, 520, yPos);
    yPos += 20;

    doc.text('VAT (20%):', 420, yPos);
    doc.text(`£${order.tax.toFixed(2)}`, 520, yPos);
    yPos += 20;

    doc.fontSize(12).fillColor('#6B1A2A').font('Helvetica-Bold');
    doc.text('TOTAL:', 420, yPos);
    doc.text(`£${order.total.toFixed(2)}`, 520, yPos);
    yPos += 30;

    // Notes
    if (order.notes) {
      doc.fontSize(10).fillColor('#6B1A2A').text('Notes:', 50, yPos);
      doc.fontSize(9).fillColor('#333').text(order.notes, 50, yPos + 20, { width: 500 });
      yPos += 60;
    }

    // Terms
    doc.fontSize(9).fillColor('#666');
    doc.text('Terms & Conditions:', 50, yPos);
    doc.fontSize(8).fillColor('#999');
    doc.text('• Payment due within 30 days of invoice date', 50, yPos + 20);
    doc.text('• Production lead time: 6-8 weeks from order confirmation', 50, yPos + 35);
    doc.text('• All prices in GBP. VAT added at standard UK rate.', 50, yPos + 50);
    doc.text('• Title of goods remains with Kesar Kreation Threads until full payment received', 50, yPos + 65);
    doc.text('• Contact: wholesale@kesarkreationthreads.com | +44 20 7123 4567', 50, yPos + 90);

    doc.end();
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};