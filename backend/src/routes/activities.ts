import { Router } from 'express';
import db from '../database';
import { Activity } from '../types';

const router = Router();

// Get all activities
router.get('/', (req, res) => {
  try {
    const activities = db.prepare(`
      SELECT a.*, c.company_name as customer_name, p.project_name
      FROM activities a
      LEFT JOIN customers c ON a.customer_id = c.id
      LEFT JOIN projects p ON a.project_id = p.id
      ORDER BY a.created_at DESC
    `).all();
    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// Get activities by customer
router.get('/customer/:customerId', (req, res) => {
  try {
    const activities = db.prepare('SELECT * FROM activities WHERE customer_id = ? ORDER BY created_at DESC')
      .all(req.params.customerId);
    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// Get activities by project
router.get('/project/:projectId', (req, res) => {
  try {
    const activities = db.prepare('SELECT * FROM activities WHERE project_id = ? ORDER BY created_at DESC')
      .all(req.params.projectId);
    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// Create activity
router.post('/', (req, res) => {
  try {
    const activity: Activity = req.body;
    const result = db.prepare(`
      INSERT INTO activities (customer_id, project_id, activity_type, subject, description, due_date, completed)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      activity.customer_id || null,
      activity.project_id || null,
      activity.activity_type,
      activity.subject,
      activity.description || null,
      activity.due_date || null,
      activity.completed ? 1 : 0
    );
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create activity' });
  }
});

// Update activity
router.put('/:id', (req, res) => {
  try {
    const activity: Activity = req.body;
    db.prepare(`
      UPDATE activities
      SET customer_id = ?, project_id = ?, activity_type = ?, subject = ?,
          description = ?, due_date = ?, completed = ?
      WHERE id = ?
    `).run(
      activity.customer_id || null,
      activity.project_id || null,
      activity.activity_type,
      activity.subject,
      activity.description || null,
      activity.due_date || null,
      activity.completed ? 1 : 0,
      req.params.id
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update activity' });
  }
});

// Delete activity
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM activities WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete activity' });
  }
});

export default router;
