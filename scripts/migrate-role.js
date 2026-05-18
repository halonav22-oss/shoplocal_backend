const mysql = require('mysql2/promise');

(async () => {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: 'root',
    database: 'shoplocal',
  });

  try {
    await connection.query("ALTER TABLE users ADD COLUMN role ENUM('customer','admin') DEFAULT 'customer'");
    console.info('role column added');
  } catch (error) {
    if (error.code === 'ER_DUP_FIELDNAME') {
      console.info('role column exists');
    } else {
      throw error;
    }
  } finally {
    await connection.end();
  }
})().catch((error) => {
  console.error(error.code || error.name, error.message);
  process.exit(1);
});
