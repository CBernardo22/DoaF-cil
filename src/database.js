const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const db = new DatabaseSync(path.join(__dirname, '..', 'database', 'doafacil.db'));

const script = fs.readFileSync(path.join(__dirname, '..', 'database', 'script.sql'), 'utf-8');
db.exec(script);

module.exports = db;
