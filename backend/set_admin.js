const pool = require('./src/config/db');

async function setAdmin() {
  try {
    const res = await pool.query(`UPDATE users SET role = 'admin' WHERE email = 'sagar@gmail.com';`);
    console.log(`Updated ${res.rowCount} row(s) for sagar@gmail.com`);
  } catch(err) {
    console.error(err);
  } finally {
    pool.end();
  }
}
setAdmin();
