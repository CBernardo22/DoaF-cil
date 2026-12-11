-- Script do banco de dados do DoaFácil (SQLite)

CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  telefone TEXT,
  senha TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('doador', 'ong')),
  token TEXT
);

CREATE TABLE IF NOT EXISTS alimentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  doador_id INTEGER NOT NULL,
  nome TEXT NOT NULL,
  quantidade INTEGER NOT NULL,
  unidade TEXT NOT NULL,
  validade TEXT NOT NULL,
  data_cadastro TEXT NOT NULL,
  FOREIGN KEY (doador_id) REFERENCES usuarios(id)
);

CREATE TABLE IF NOT EXISTS reservas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  alimento_id INTEGER NOT NULL,
  ong_id INTEGER NOT NULL,
  quantidade INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'reservado' CHECK (status IN ('reservado', 'retirado', 'cancelado')),
  data_reserva TEXT NOT NULL,
  FOREIGN KEY (alimento_id) REFERENCES alimentos(id),
  FOREIGN KEY (ong_id) REFERENCES usuarios(id)
);
