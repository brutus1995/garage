import { Router } from 'express';
import db from '../database';
import { Product } from '../types';

const router = Router();

// Get all products
router.get('/', (req, res) => {
  try {
    const products = db.prepare('SELECT * FROM products ORDER BY name').all();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
router.get('/:id', (req, res) => {
  try {
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Create product
router.post('/', (req, res) => {
  try {
    const product: Product = req.body;
    const result = db.prepare(`
      INSERT INTO products (
        product_code, name, category, pump_type, max_flow_rate, max_head,
        power_rating, material, price, description, specifications
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      product.product_code,
      product.name,
      product.category,
      product.pump_type || null,
      product.max_flow_rate || null,
      product.max_head || null,
      product.power_rating || null,
      product.material || null,
      product.price || null,
      product.description || null,
      product.specifications || null
    );
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
router.put('/:id', (req, res) => {
  try {
    const product: Product = req.body;
    db.prepare(`
      UPDATE products
      SET product_code = ?, name = ?, category = ?, pump_type = ?, max_flow_rate = ?,
          max_head = ?, power_rating = ?, material = ?, price = ?, description = ?,
          specifications = ?
      WHERE id = ?
    `).run(
      product.product_code,
      product.name,
      product.category,
      product.pump_type || null,
      product.max_flow_rate || null,
      product.max_head || null,
      product.power_rating || null,
      product.material || null,
      product.price || null,
      product.description || null,
      product.specifications || null,
      req.params.id
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
