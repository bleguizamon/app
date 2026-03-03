const express = require('express');
const path = require('path');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.PGUSER || 'user',
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'clientes',
  password: process.env.PGPASSWORD || '12345678',
  port: parseInt(process.env.PGPORT || '5432', 10),
});

// 1. CREATE (Insertar)
app.post('/clientes', async (req, res) => {
  const { nombre, apellido, correo_electronico, ciudad } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO clientes (nombre, apellido, correo_electronico, ciudad) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, apellido, correo_electronico, ciudad]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json(err.message); }
});

// 2. READ (Leer todos)
app.get('/clientes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM clientes ORDER BY cliente_id DESC');
    res.json(result.rows);
  } catch (err) { res.status(500).json(err.message); }
});

// 3. UPDATE (Actualizar)
app.put('/clientes/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, ciudad } = req.body;
  try {
    const result = await pool.query(
      'UPDATE clientes SET nombre=$1, apellido=$2, ciudad=$3 WHERE cliente_id=$4 RETURNING *',
      [nombre, apellido, ciudad, id]
    );
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json(err.message); }
});

// 4. DELETE (Borrar)
app.delete('/clientes/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM clientes WHERE cliente_id = $1', [id]);
    res.json({ message: "Cliente eliminado" });
  } catch (err) { res.status(500).json(err.message); }
});

// Servir frontend estático (cuando se ejecuta en contenedor unificado)
const publicPath = path.join(__dirname, 'public');
if (require('fs').existsSync(publicPath)) {
  app.use(express.static(publicPath));
  app.get('*', (req, res) => res.sendFile(path.join(publicPath, 'index.html')));
}

app.listen(3001, () => console.log('Server CRUD en puerto 3001'));