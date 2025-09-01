const { Pool } = require('pg');


const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "practiceNode",
    password: "123456",
    port: 5432

});

//testing if the connection is established or not
(async () => {
  let client;
  try 
  {
    client = await pool.connect();
    console.log('Connection established successfully!');
  } 
  catch (err) 
  {
    console.error('Connection failed:', err.message);
  } 
  finally 
  {
    if (client) client.release();
  }
})();

module.exports = pool;

