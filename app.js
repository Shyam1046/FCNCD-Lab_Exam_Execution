// Importing the 'pg' library to work with PostgreSQL
const { Client } = require('pg');
// Creating a new client instance to connect to the PostgreSQL database
const client = new Client({
 host: process.env.DB_HOST,
 user: process.env.DB_USER,
 password: process.env.DB_PASSWORD,
 database: process.env.DB_NAME,
 port: 5432,
});
// Connect to PostgreSQL
client.connect()
 .then(() => {
 console.log("Connected to the database successfully!");
 return client.query('SELECT NOW()'); // Simple query to check the connection
 })
 .then(result => {
 console.log("Current time from database:", result.rows[0]);
 client.end(); // Close the connection
 })
 .catch(err => {
 console.error('Error connecting to the database', err);
 client.end();
 });