import { useEffect, useState } from 'react';
import axios from 'axios';

// '' = mismo origen (contenedor unificado), undefined = dev con backend en 3001
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

function App() {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({ nombre: '', apellido: '', correo_electronico: '', ciudad: '' });

  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  const getClientes = async () => {
    setCargando(true);
    setError(null);
    try {
      const res = await axios.get(`${API_URL}/clientes`);
      setClientes(res.data);
    } catch (err) {
      setError(err.message || `No se pudo conectar con el servidor. ¿Está el backend en ${API_URL}?`);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { getClientes(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/clientes`, form);
    setForm({ nombre: '', apellido: '', correo_electronico: '', ciudad: '' });
    getClientes();
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminarlo?")) {
      await axios.delete(`${API_URL}/clientes/${id}`);
      getClientes();
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>CRUD de Clientes</h1>
      
      {/* Formulario de Creación */}
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Nombre" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required />
        <input placeholder="Apellido" value={form.apellido} onChange={e => setForm({...form, apellido: e.target.value})} required />
        <input placeholder="Email" value={form.correo_electronico} onChange={e => setForm({...form, correo_electronico: e.target.value})} required />
        <input placeholder="Ciudad" value={form.ciudad} onChange={e => setForm({...form, ciudad: e.target.value})} />
        <button type="submit">Guardar</button>
      </form>

      {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
      {cargando && clientes.length === 0 && <p>Cargando clientes...</p>}

      {/* Tabla de Datos */}
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f4f4f4' }}>
          <tr>
            <th>Nombre</th><th>Email</th><th>Ciudad</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map(c => (
            <tr key={c.cliente_id}>
              <td>{c.nombre} {c.apellido}</td>
              <td>{c.correo_electronico}</td>
              <td>{c.ciudad}</td>
              <td>
                <button onClick={() => handleDelete(c.cliente_id)} style={{ color: 'red' }}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;