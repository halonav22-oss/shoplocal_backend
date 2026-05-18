-- ============================================
-- INICIALIZAR BASE DE DATOS SHOPLOCAL
-- ============================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS shoplocal;
USE shoplocal;

-- ============================================
-- TABLAS
-- ============================================

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  postalCode VARCHAR(10),
  role ENUM('customer','admin') DEFAULT 'customer',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);

-- Tabla de Categorías
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Productos
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  imageUrl VARCHAR(500),
  categoryId INT,
  stock INT DEFAULT 0,
  isAvailable BOOLEAN DEFAULT TRUE,
  rating DECIMAL(3,2) DEFAULT 0,
  reviewCount INT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (categoryId) REFERENCES categories(id),
  INDEX idx_category (categoryId),
  INDEX idx_available (isAvailable)
);

-- Tabla de Pedidos
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  status ENUM('pendiente','confirmado','preparando','camino','entregado') DEFAULT 'pendiente',
  totalAmount DECIMAL(10,2) NOT NULL,
  deliveryAddress TEXT NOT NULL,
  city VARCHAR(100),
  postalCode VARCHAR(10),
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_status (status),
  INDEX idx_createdAt (createdAt)
);

-- Tabla de Items del Pedido
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL,
  productId INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  priceAtPurchase DECIMAL(10,2) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (productId) REFERENCES products(id) ON DELETE RESTRICT,
  UNIQUE KEY unique_order_product (orderId, productId),
  INDEX idx_orderId (orderId),
  INDEX idx_productId (productId)
);

-- ============================================
-- DATOS DE EJEMPLO
-- ============================================

-- Insertar categorías
INSERT IGNORE INTO categories (name, description, icon) VALUES
('Ramos', 'Ramos de flores variadas', 'bouquet'),
('Plantas', 'Plantas ornamentales', 'potted-plant'),
('Coronas', 'Coronas y arreglos fúnebres', 'wreath'),
('Arreglos', 'Cajas, cestos y arreglos especiales', 'gift'),
('Accesorios', 'Papel, lazos, tarjetas', 'ribbon');

-- Insertar productos (más de 10 para cumplir requisito)
INSERT IGNORE INTO products (name, description, price, categoryId, stock, isAvailable, rating, reviewCount) VALUES
('Ramo de Rosas Rojas', 'Precioso ramo de 12 rosas rojas con follaje verde. Ideal para ocasiones especiales.', 25.00, 1, 15, TRUE, 4.8, 24),
('Orquídea Blanca', 'Hermosa orquídea blanca en maceta. Flor elegante y duradera.', 18.00, 2, 8, TRUE, 4.5, 12),
('Planta Cactus Mix', 'Set de 3 pequeños cactus en maceta. Bajo mantenimiento.', 12.00, 2, 20, TRUE, 4.3, 5),
('Ramo Girasoles', 'Luminoso ramo de 9 girasoles amarillos. Perfecto para regalar alegría.', 22.00, 1, 10, TRUE, 4.9, 31),
('Corona Fúnebre Clásica', 'Corona tradicional con flores blancas. Para homenajes dignos.', 45.00, 3, 5, TRUE, 4.7, 8),
('Caja Flores Premium', 'Caja redonda con flores variadas. Presentación lujosa.', 35.00, 4, 3, TRUE, 4.9, 15),
('Ramo Margaritas', 'Ramo alegre de 15 margaritas blancas. Perfecto para alegrías.', 16.50, 1, 12, TRUE, 4.6, 18),
('Suculentas Variadas', 'Conjunto de 5 suculentas en mini macetas. Decoración moderna.', 24.99, 2, 7, TRUE, 4.4, 9),
('Ramo Lirios Blancos', 'Elegante ramo de 6 lirios blancos perfumados. Flores premium.', 32.00, 1, 5, TRUE, 4.8, 22),
('Planta Monstera', 'Frondosa Monstera deliciosa. Planta de interior muy popular.', 28.50, 2, 4, TRUE, 4.7, 14),
('Ramo Tulipanes Colores', 'Ramo multicolor de 12 tulipanes holandeses. Primavera en casa.', 20.00, 1, 11, TRUE, 4.5, 20),
('Corona Celebración', 'Corona decorativa para eventos y celebraciones especiales.', 38.00, 3, 3, TRUE, 4.6, 6),
('Cesta Regalo Flores', 'Cesta con flores variadas y complementos aromáticos.', 42.00, 4, 2, TRUE, 4.8, 11),
('Planta Pothos Colgante', 'Pothos con maceta colgante. Ideal para espacios reducidos.', 15.00, 2, 9, TRUE, 4.4, 7),
('Ramo Peonías Rosas', 'Ramo de 8 peonías rosas. Flores de lujo y textura.', 38.50, 1, 4, TRUE, 4.9, 19);

-- Insertar usuario de prueba (contraseña: prueba123)
INSERT IGNORE INTO users (email, password, name, phone, address, city, postalCode) VALUES
('cliente@ejemplo.com', '$2b$10$n1nT9pLcHvT/oqJfXRbh..MxJdHz7.pFfqBNKPEKFWQqLk8S4q.kS', 'Juan García', '600123456', 'Calle Mayor 15', 'Almería', '04001');

ALTER TABLE users ADD COLUMN IF NOT EXISTS role ENUM('customer','admin') DEFAULT 'customer';

-- ============================================
-- FIN
-- ============================================
