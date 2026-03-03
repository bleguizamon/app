-- 1. Crear la tabla de Clientes
CREATE TABLE IF NOT EXISTS clientes (
    cliente_id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    correo_electronico VARCHAR(100) UNIQUE,
    telefono VARCHAR(20),
    fecha_registro DATE DEFAULT CURRENT_DATE,
    ciudad VARCHAR(50)
);

-- 2. Crear la tabla de Pedidos
CREATE TABLE IF NOT EXISTS pedidos (
    pedido_id SERIAL PRIMARY KEY,
    cliente_id INT,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    monto_total DECIMAL(10, 2),
    metodo_pago VARCHAR(30),
    estado_envio VARCHAR(20),
    codigo_rastreo VARCHAR(50),
    CONSTRAINT fk_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(cliente_id) ON DELETE CASCADE
);

-- 3. Inserción de 15 Clientes (Usamos ON CONFLICT para evitar errores si ya existen)
INSERT INTO clientes (nombre, apellido, correo_electronico, telefono, fecha_registro, ciudad) VALUES
('Juan', 'Pérez', 'juan.perez@email.com', '555-0101', '2024-01-10', 'Madrid'),
('María', 'García', 'm.garcia@email.com', '555-0102', '2024-01-12', 'Barcelona'),
('Carlos', 'López', 'clopez@email.com', '555-0103', '2024-01-15', 'Valencia'),
('Ana', 'Martínez', 'ana.mtz@email.com', '555-0104', '2024-01-20', 'Sevilla'),
('Luis', 'Rodríguez', 'lucho.rod@email.com', '555-0105', '2024-01-22', 'Bilbao'),
('Lucía', 'Sánchez', 'lucia.s@email.com', '555-0106', '2024-02-01', 'Madrid'),
('Diego', 'Fernández', 'dfer@email.com', '555-0107', '2024-02-05', 'Málaga'),
('Elena', 'Gómez', 'elena.g@email.com', '555-0108', '2024-02-10', 'Zaragoza'),
('Javier', 'Díaz', 'j.diaz@email.com', '555-0109', '2024-02-14', 'Murcia'),
('Sofía', 'Ruiz', 'sofia.ruiz@email.com', '555-0110', '2024-02-18', 'Palma'),
('Andrés', 'Morales', 'andres.m@email.com', '555-0111', '2024-02-20', 'Alicante'),
('Paula', 'Jiménez', 'pau.jim@email.com', '555-0112', '2024-02-22', 'Valladolid'),
('Roberto', 'Vázquez', 'rob.vaz@email.com', '555-0113', '2024-02-25', 'Vigo'),
('Marta', 'Castro', 'marta.c@email.com', '555-0114', '2024-02-27', 'Gijón'),
('Ricardo', 'Ortiz', 'r.ortiz@email.com', '555-0115', '2024-02-28', 'Granada')
ON CONFLICT (correo_electronico) DO NOTHING;

-- 4. Inserción de 15 Pedidos
-- Nota: En un script real de producción, no insertaríamos pedidos fijos así
-- porque dependen de que los clientes mantengan los mismos IDs.
INSERT INTO pedidos (cliente_id, monto_total, metodo_pago, estado_envio, codigo_rastreo) VALUES
(1, 150.50, 'Tarjeta', 'Entregado', 'TRK-001'),
(2, 85.00, 'PayPal', 'Enviado', 'TRK-002'),
(3, 210.99, 'Transferencia', 'Pendiente', NULL),
(1, 45.20, 'Tarjeta', 'Entregado', 'TRK-004'),
(5, 320.00, 'Tarjeta', 'Enviado', 'TRK-005'),
(6, 12.50, 'PayPal', 'Cancelado', NULL),
(7, 99.99, 'Efectivo', 'Entregado', 'TRK-007'),
(8, 250.00, 'Tarjeta', 'Procesando', 'TRK-008'),
(9, 60.00, 'Transferencia', 'Enviado', 'TRK-009'),
(10, 115.30, 'Tarjeta', 'Entregado', 'TRK-010'),
(11, 30.00, 'Efectivo', 'Pendiente', NULL),
(12, 500.00, 'Tarjeta', 'Enviado', 'TRK-012'),
(13, 15.75, 'PayPal', 'Entregado', 'TRK-013'),
(14, 88.40, 'Transferencia', 'Enviado', 'TRK-014'),
(15, 210.00, 'Tarjeta', 'Procesando', 'TRK-015');