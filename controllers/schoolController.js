import pool from '../config/db.js';

export const createSchool = async (req, res) => {
  const { name, address, latitude, longitude } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, address, latitude, longitude]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating school:', err);
    res.status(500).json({ error: 'Failed to create school' });
  }
};

export const getAllSchools = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM schools');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching schools:', err);
    res.status(500).json({ error: 'Failed to fetch schools' });
  }
};

export const getSchoolById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM schools WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'School not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching school by ID:', err);
    res.status(500).json({ error: 'Failed to fetch school' });
  }
};

export const updateSchool = async (req, res) => {
  const { name, address, latitude, longitude } = req.body;
  try {
    const result = await pool.query(
      'UPDATE schools SET name = $1, address = $2, latitude = $3, longitude = $4 WHERE id = $5 RETURNING *',
      [name, address, latitude, longitude, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'School not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating school:', err);
    res.status(500).json({ error: 'Failed to update school' });
  }
};

export const deleteSchool = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM schools WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'School not found' });
    }
    res.json({ message: 'School deleted successfully' });
  } catch (err) {
    console.error('Error deleting school:', err);
    res.status(500).json({ error: 'Failed to delete school' });
  }
};
