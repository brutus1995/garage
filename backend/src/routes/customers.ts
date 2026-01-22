import { Router } from 'express';
import db from '../database';
import { Customer } from '../types';

const router = Router();

// Get all customers
router.get('/', (req, res) => {
  try {
    const customers = db.prepare('SELECT * FROM customers ORDER BY created_at DESC').all();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

// Get single customer
router.get('/:id', (req, res) => {
  try {
    const customer = db.prepare('SELECT * FROM customers WHERE id = ?').get(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch customer' });
  }
});

// Create customer
router.post('/', (req, res) => {
  try {
    const customer: Customer = req.body;
    const result = db.prepare(`
      INSERT INTO customers (company_name, contact_person, email, phone, address, city, state, zip_code, industry, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      customer.company_name,
      customer.contact_person,
      customer.email,
      customer.phone || null,
      customer.address || null,
      customer.city || null,
      customer.state || null,
      customer.zip_code || null,
      customer.industry || null,
      customer.notes || null
    );
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create customer' });
  }
});

// Update customer
router.put('/:id', (req, res) => {
  try {
    const customer: Customer = req.body;
    db.prepare(`
      UPDATE customers
      SET company_name = ?, contact_person = ?, email = ?, phone = ?, address = ?,
          city = ?, state = ?, zip_code = ?, industry = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      customer.company_name,
      customer.contact_person,
      customer.email,
      customer.phone || null,
      customer.address || null,
      customer.city || null,
      customer.state || null,
      customer.zip_code || null,
      customer.industry || null,
      customer.notes || null,
      req.params.id
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update customer' });
  }
});

// Delete customer
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM customers WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete customer' });
  }
});

export default router;
