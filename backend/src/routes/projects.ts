import { Router } from 'express';
import db from '../database';
import { Project } from '../types';

const router = Router();

// Get all projects
router.get('/', (req, res) => {
  try {
    const projects = db.prepare(`
      SELECT p.*, c.company_name as customer_name
      FROM projects p
      LEFT JOIN customers c ON p.customer_id = c.id
      ORDER BY p.created_at DESC
    `).all();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Get projects by customer
router.get('/customer/:customerId', (req, res) => {
  try {
    const projects = db.prepare('SELECT * FROM projects WHERE customer_id = ? ORDER BY created_at DESC')
      .all(req.params.customerId);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Get single project
router.get('/:id', (req, res) => {
  try {
    const project = db.prepare(`
      SELECT p.*, c.company_name as customer_name, c.contact_person, c.email
      FROM projects p
      LEFT JOIN customers c ON p.customer_id = c.id
      WHERE p.id = ?
    `).get(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// Create project
router.post('/', (req, res) => {
  try {
    const project: Project = req.body;
    const result = db.prepare(`
      INSERT INTO projects (
        customer_id, project_name, description, status, priority, estimated_value,
        close_date, pump_type, flow_rate, head_pressure, power_requirements,
        application, technical_notes
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      project.customer_id,
      project.project_name,
      project.description || null,
      project.status || 'lead',
      project.priority || 'medium',
      project.estimated_value || null,
      project.close_date || null,
      project.pump_type || null,
      project.flow_rate || null,
      project.head_pressure || null,
      project.power_requirements || null,
      project.application || null,
      project.technical_notes || null
    );
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Update project
router.put('/:id', (req, res) => {
  try {
    const project: Project = req.body;
    db.prepare(`
      UPDATE projects
      SET customer_id = ?, project_name = ?, description = ?, status = ?, priority = ?,
          estimated_value = ?, close_date = ?, pump_type = ?, flow_rate = ?,
          head_pressure = ?, power_requirements = ?, application = ?, technical_notes = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      project.customer_id,
      project.project_name,
      project.description || null,
      project.status || 'lead',
      project.priority || 'medium',
      project.estimated_value || null,
      project.close_date || null,
      project.pump_type || null,
      project.flow_rate || null,
      project.head_pressure || null,
      project.power_requirements || null,
      project.application || null,
      project.technical_notes || null,
      req.params.id
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// Delete project
router.delete('/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

export default router;
