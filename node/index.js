import express from 'express';
import mysql from 'mysql2/promise';

const app = express();
const port = 3000;

const nomes = [
    'Wesley',
    'Wescley',
    'Luiz',
    'Vinicius',
    'Ana',
    'Carlos',
    'Fernanda',
    'Marcos'
];

const config = {
    host: 'db',
    user: 'root',
    password: 'root',
    database: 'nodedb'
};

function getRandomName() {
    return nomes[Math.floor(Math.random() * nomes.length)];
}

app.get('/', async (req, res) => {
    const connection = await mysql.createConnection(config);

    await connection.execute(`
    CREATE TABLE IF NOT EXISTS people (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255)
    )
  `);

    const randomName = getRandomName();

    await connection.execute(
        'INSERT INTO people (name) VALUES (?)',
        [randomName]
    );

    const [rows] = await connection.execute('SELECT name FROM people');

    await connection.end();

    let html = `<h1>Full Cycle Rocks!</h1>\n\n`;

    rows.forEach(row => {
        html += `- ${row.name} <br>`;
    });

    res.send(html);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Running on port: ${port}`);
});