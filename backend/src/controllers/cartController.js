import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const getCartQuery = (req) => {
  if (req.user) return { user: req.user._id };
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || req.body.sessionId;
  return sessionId ? { sessionId } : null;
};

export const getCart = async (req, res) => {
  try {
    const query = getCartQuery(req);
    if (!query) {
      return res.status(400).json({ success: false, error: 'Session ID required' });
    }

    let cart = await Cart.findOne(query).populate('items.product').lean();
    if (!cart) {
      cart = { items: [], subtotal: 0, itemCount: 0 };
    }
    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const query = getCartQuery(req);
    if (!query) {
      return res.status(400).json({ success: false, error: 'Session ID required' });
    }

    const { productId, designCode, size, quantity = 1 } = req.body;

    if (!productId && !designCode) {
      return res.status(400).json({ success: false, error: 'Product ID or design code required' });
    }

    const productQuery = productId ? { _id: productId } : { designCode: designCode.toUpperCase() };
    const product = await Product.findOne({ ...productQuery, isActive: true });

    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    const sizeOption = product.sizes.find(s => s.size === size);
    if (!sizeOption) {
      return res.status(400).json({ success: false, error: 'Invalid size for this product' });
    }

    if (sizeOption.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: `Only ${sizeOption.stock} pieces available in this size`
      });
    }

    if (quantity < product.moq) {
      return res.status(400).json({
        success: false,
        error: `Minimum order quantity is ${product.moq} pieces`
      });
    }

    let cart = await Cart.findOne(query);
    if (!cart) {
      cart = await Cart.create({ ...query, items: [] });
    }

    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === product._id.toString() && item.size === size
    );

    const primaryImage = product.images.find(img => img.isPrimary) || product.images[0];

    if (existingItemIndex >= 0) {
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;
      if (newQuantity > sizeOption.stock) {
        return res.status(400).json({
          success: false,
          error: `Only ${sizeOption.stock} pieces available in this size`
        });
      }
      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      cart.items.push({
        product: product._id,
        designCode: product.designCode,
        name: product.name,
        size,
        quantity,
        price: product.price,
        image: primaryImage?.url || ''
      });
    }

    await cart.save();
    const populatedCart = await Cart.findById(cart._id).populate('items.product').lean();

    res.json({ success: true, cart: populatedCart });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const query = getCartQuery(req);
    if (!query) {
      return res.status(400).json({ success: false, error: 'Session ID required' });
    }

    const { itemId, quantity, size } = req.body;
    const cart = await Cart.findOne(query);

    if (!cart) {
      return res.status(404).json({ success: false, error: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found in cart' });
    }

    const product = await Product.findById(item.product);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product no longer available' });
    }

    const targetSize = size || item.size;
    const sizeOption = product.sizes.find(s => s.size === targetSize);

    if (!sizeOption) {
      return res.status(400).json({ success: false, error: 'Invalid size' });
    }

    if (quantity < product.moq) {
      return res.status(400).json({
        success: false,
        error: `Minimum order quantity is ${product.moq} pieces`
      });
    }

    if (quantity > sizeOption.stock) {
      return res.status(400).json({
        success: false,
        error: `Only ${sizeOption.stock} pieces available`
      });
    }

    item.quantity = quantity;
    if (size) item.size = size;

    await cart.save();
    const populatedCart = await Cart.findById(cart._id).populate('items.product').lean();

    res.json({ success: true, cart: populatedCart });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const query = getCartQuery(req);
    if (!query) {
      return res.status(400).json({ success: false, error: 'Session ID required' });
    }

    const { itemId } = req.params;
    const cart = await Cart.findOne(query);

    if (!cart) {
      return res.status(404).json({ success: false, error: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item._id.toString() !== itemId);
    await cart.save();

    const populatedCart = await Cart.findById(cart._id).populate('items.product').lean();
    res.json({ success: true, cart: populatedCart });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const clearCart = async (req, res) => {
  try {
    const query = getCartQuery(req);
    if (!query) {
      return res.status(400).json({ success: false, error: 'Session ID required' });
    }

    const cart = await Cart.findOne(query);
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.json({ success: true, message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getCartCount = async (req, res) => {
  try {
    const query = getCartQuery(req);
    if (!query) {
      return res.json({ success: true, count: 0 });
    }

    const cart = await Cart.findOne(query).lean();
    const count = cart ? cart.itemCount : 0;

    res.json({ success: true, count });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};