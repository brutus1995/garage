import { Router } from 'express';
import db from '../database';
import { Quote, QuoteItem } from '../types';

const router = Router();

// Get all quotes
router.get('/', (req, res) => {
  try {
    const quotes = db.prepare(`
      SELECT q.*, p.project_name, c.company_name as customer_name
      FROM quotes q
      LEFT JOIN projects p ON q.project_id = p.id
      LEFT JOIN customers c ON p.customer_id = c.id
      ORDER BY q.created_at DESC
    `).all();
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
});

// Get quotes by project
router.get('/project/:projectId', (req, res) => {
  try {
    const quotes = db.prepare('SELECT * FROM quotes WHERE project_id = ? ORDER BY created_at DESC')
      .all(req.params.projectId);
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
});

// Get single quote with items
router.get('/:id', (req, res) => {
  try {
    const quote = db.prepare(`
      SELECT q.*, p.project_name, c.company_name as customer_name
      FROM quotes q
      LEFT JOIN projects p ON q.project_id = p.id
      LEFT JOIN customers c ON p.customer_id = c.id
      WHERE q.id = ?
    `).get(req.params.id);

    if (!quote) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    const items = db.prepare('SELECT * FROM quote_items WHERE quote_id = ?').all(req.params.id);
    res.json({ ...quote, items });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quote' });
  }
});

// Create quote with items
router.post('/', (req, res) => {
  try {
    const { quote, items }: { quote: Quote; items: QuoteItem[] } = req.body;

    const result = db.prepare(`
      INSERT INTO quotes (project_id, quote_number, total_amount, status, valid_until, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      quote.project_id,
      quote.quote_number,
      quote.total_amount,
      quote.status || 'draft',
      quote.valid_until || null,
      quote.notes || null
    );

    const quoteId = result.lastInsertRowid;

    // Insert quote items
    const insertItem = db.prepare(`
      INSERT INTO quote_items (quote_id, product_id, description, quantity, unit_price, total_price)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insertItem.run(
        quoteId,
        item.product_id || null,
        item.description,
        item.quantity,
        item.unit_price,
        item.total_price
      );
    }

    res.status(201).json({ id: quoteId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create quote' });
  }
});

// Update quote
router.put('/:id', (req, res) => {
  try {
    const { quote, items }: { quote: Quote; items: QuoteItem[] } = req.body;

    db.prepare(`
      UPDATE quotes
      SET project_id = ?, quote_number = ?, total_amount = ?, status = ?,
          valid_until = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      quote.project_id,
      quote.quote_number,
      quote.total_amount,
      quote.status || 'draft',
      quote.valid_until || null,
      quote.notes || null,
      req.params.id
    );

    // Delete existing items and insert new ones
    db.prepare('DELETE FROM quote_items WHERE quote_id = ?').run(req.params.id);

    const insertItem = db.prepare(`
      INSERT INTO quote_items (quote_id, product_id, description, quantity, unit_price, total_price)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insertItem.run(
        req.params.id,
        item.product_id || null,
        item.description,
        item.quantity,
        item.unit_price,
        item.total_price
      );
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update quote' });
  }
});

// Delete quote
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM quotes WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete quote' });
  }
});

export default router;
