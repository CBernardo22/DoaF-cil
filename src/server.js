const express = require('express');
const crypto = require('crypto');
const path = require('path');
const db = require('./database');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));


function gerarHash(senha) {
  return crypto.createHash('sha256').update(senha).digest('hex');
}

function hoje() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
}

function diasAteVencer(validade) {
  const umDia = 1000 * 60 * 60 * 24;
  return Math.round((new Date(validade) - new Date(hoje())) / umDia);
}

function quantidadeDisponivel(alimento) {
  const r = db.prepare("SELECT COALESCE(SUM(quantidade), 0) AS total FROM reservas WHERE alimento_id = ? AND status != 'cancelado'").get(alimento.id);
  return alimento.quantidade - r.total;
}

function autenticar(req, res, next) {
  const token = req.headers.authorization;
  const usuario = token ? db.prepare('SELECT * FROM usuarios WHERE token = ?').get(token) : null;
  if (!usuario) {
    return res.status(401).json({ erro: 'Faça login novamente' });
  }
  req.usuario = usuario;
  next();
}


app.post('/api/usuarios', (req, res) => {
  const { nome, email, telefone, senha, tipo } = req.body;

  if (!nome || !email || !senha || !tipo) {
    return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios' });
  }
  if (senha.length < 6) {
    return res.status(400).json({ erro: 'A senha deve ter pelo menos 6 caracteres' });
  }
  if (tipo !== 'doador' && tipo !== 'ong') {
    return res.status(400).json({ erro: 'Tipo de usuário inválido' });
  }
  const existe = db.prepare('SELECT id FROM usuarios WHERE email = ?').get(email);
  if (existe) {
    return res.status(400).json({ erro: 'Este e-mail já está cadastrado' });
  }

  db.prepare('INSERT INTO usuarios (nome, email, telefone, senha, tipo) VALUES (?, ?, ?, ?, ?)')
    .run(nome, email, telefone || null, gerarHash(senha), tipo);
  res.status(201).json({ mensagem: 'Cadastro realizado com sucesso' });
});

app.post('/api/login', (req, res) => {
  const { email, senha } = req.body;
  const usuario = db.prepare('SELECT * FROM usuarios WHERE email = ? AND senha = ?').get(email, gerarHash(senha || ''));
  if (!usuario) {
    return res.status(401).json({ erro: 'E-mail ou senha incorretos' });
  }
  const token = crypto.randomUUID();
  db.prepare('UPDATE usuarios SET token = ? WHERE id = ?').run(token, usuario.id);
  res.json({ token, nome: usuario.nome, tipo: usuario.tipo });
});

app.get('/api/perfil', autenticar, (req, res) => {
  const { id, nome, email, telefone, tipo } = req.usuario;
  res.json({ id, nome, email, telefone, tipo });
});

app.put('/api/perfil', autenticar, (req, res) => {
  const { nome, email, telefone } = req.body;
  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nome e e-mail são obrigatórios' });
  }
  const outro = db.prepare('SELECT id FROM usuarios WHERE email = ? AND id != ?').get(email, req.usuario.id);
  if (outro) {
    return res.status(400).json({ erro: 'Este e-mail já está em uso' });
  }
  db.prepare('UPDATE usuarios SET nome = ?, email = ?, telefone = ? WHERE id = ?')
    .run(nome, email, telefone || null, req.usuario.id);
  res.json({ mensagem: 'Perfil atualizado' });
});

app.put('/api/senha', autenticar, (req, res) => {
  const { senhaAtual, novaSenha } = req.body;
  if (gerarHash(senhaAtual || '') !== req.usuario.senha) {
    return res.status(400).json({ erro: 'Senha atual incorreta' });
  }
  if (!novaSenha || novaSenha.length < 6) {
    return res.status(400).json({ erro: 'A nova senha deve ter pelo menos 6 caracteres' });
  }
  db.prepare('UPDATE usuarios SET senha = ? WHERE id = ?').run(gerarHash(novaSenha), req.usuario.id);
  res.json({ mensagem: 'Senha alterada' });
});

app.post('/api/alimentos', autenticar, (req, res) => {
  if (req.usuario.tipo !== 'doador') {
    return res.status(403).json({ erro: 'Apenas doadores podem cadastrar alimentos' });
  }
  const { nome, quantidade, unidade, validade } = req.body;
  const qtd = parseInt(quantidade);

  if (!nome || !unidade || !validade) {
    return res.status(400).json({ erro: 'Preencha todos os campos' });
  }
  if (isNaN(qtd) || qtd <= 0) {
    return res.status(400).json({ erro: 'A quantidade deve ser maior que zero' });
  }
  if (diasAteVencer(validade) < 0) {
    return res.status(400).json({ erro: 'Não é possível doar um alimento vencido' });
  }

  db.prepare('INSERT INTO alimentos (doador_id, nome, quantidade, unidade, validade, data_cadastro) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.usuario.id, nome, qtd, unidade, validade, hoje());
  res.status(201).json({ mensagem: 'Alimento cadastrado' });
});

app.get('/api/alimentos/meus', autenticar, (req, res) => {
  const lista = db.prepare('SELECT * FROM alimentos WHERE doador_id = ? ORDER BY validade').all(req.usuario.id);
  res.json(lista.map(a => ({
    ...a,
    disponivel: quantidadeDisponivel(a),
    dias: diasAteVencer(a.validade)
  })));
});

app.get('/api/alimentos', autenticar, (req, res) => {
  const lista = db.prepare(`
    SELECT a.*, u.nome AS doador, u.telefone AS telefone_doador
    FROM alimentos a JOIN usuarios u ON u.id = a.doador_id
    WHERE a.validade >= ?
    ORDER BY a.validade`).all(hoje());

  const resultado = lista
    .map(a => ({ ...a, disponivel: quantidadeDisponivel(a), dias: diasAteVencer(a.validade) }))
    .filter(a => a.disponivel > 0);
  res.json(resultado);
});

app.delete('/api/alimentos/:id', autenticar, (req, res) => {
  const alimento = db.prepare('SELECT * FROM alimentos WHERE id = ? AND doador_id = ?').get(req.params.id, req.usuario.id);
  if (!alimento) {
    return res.status(404).json({ erro: 'Alimento não encontrado' });
  }
  const reservas = db.prepare("SELECT COUNT(*) AS total FROM reservas WHERE alimento_id = ? AND status != 'cancelado'").get(alimento.id);
  if (reservas.total > 0) {
    return res.status(400).json({ erro: 'Não é possível excluir um alimento que já tem reservas' });
  }
  db.prepare('DELETE FROM alimentos WHERE id = ?').run(alimento.id);
  res.json({ mensagem: 'Alimento excluído' });
});

app.post('/api/reservas', autenticar, (req, res) => {
  if (req.usuario.tipo !== 'ong') {
    return res.status(403).json({ erro: 'Apenas ONGs podem reservar alimentos' });
  }
  const { alimentoId, quantidade } = req.body;
  const qtd = parseInt(quantidade);
  const alimento = db.prepare('SELECT * FROM alimentos WHERE id = ?').get(alimentoId);

  if (!alimento) {
    return res.status(404).json({ erro: 'Alimento não encontrado' });
  }
  if (diasAteVencer(alimento.validade) < 0) {
    return res.status(400).json({ erro: 'Este alimento já venceu' });
  }
  if (isNaN(qtd) || qtd <= 0) {
    return res.status(400).json({ erro: 'Informe uma quantidade válida' });
  }
  if (qtd > quantidadeDisponivel(alimento)) {
    return res.status(400).json({ erro: 'Quantidade maior que a disponível' });
  }

  db.prepare('INSERT INTO reservas (alimento_id, ong_id, quantidade, data_reserva) VALUES (?, ?, ?, ?)')
    .run(alimento.id, req.usuario.id, qtd, hoje());
  res.status(201).json({ mensagem: 'Reserva realizada' });
});

app.get('/api/reservas', autenticar, (req, res) => {
  let sql = `
    SELECT r.*, a.nome AS alimento, a.unidade, a.validade,
           d.nome AS doador, d.telefone AS telefone_doador,
           o.nome AS ong, o.telefone AS telefone_ong
    FROM reservas r
    JOIN alimentos a ON a.id = r.alimento_id
    JOIN usuarios d ON d.id = a.doador_id
    JOIN usuarios o ON o.id = r.ong_id `;
  sql += req.usuario.tipo === 'ong' ? 'WHERE r.ong_id = ?' : 'WHERE a.doador_id = ?';
  sql += ' ORDER BY r.id DESC';
  res.json(db.prepare(sql).all(req.usuario.id));
});

app.put('/api/reservas/:id/retirar', autenticar, (req, res) => {
  const reserva = db.prepare(`
    SELECT r.* FROM reservas r JOIN alimentos a ON a.id = r.alimento_id
    WHERE r.id = ? AND a.doador_id = ?`).get(req.params.id, req.usuario.id);
  if (!reserva) {
    return res.status(404).json({ erro: 'Reserva não encontrada' });
  }
  if (reserva.status !== 'reservado') {
    return res.status(400).json({ erro: 'Esta reserva não está mais ativa' });
  }
  db.prepare("UPDATE reservas SET status = 'retirado' WHERE id = ?").run(reserva.id);
  res.json({ mensagem: 'Retirada confirmada' });
});

app.put('/api/reservas/:id/cancelar', autenticar, (req, res) => {
  const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND ong_id = ?').get(req.params.id, req.usuario.id);
  if (!reserva) {
    return res.status(404).json({ erro: 'Reserva não encontrada' });
  }
  if (reserva.status !== 'reservado') {
    return res.status(400).json({ erro: 'Esta reserva não pode ser cancelada' });
  }
  db.prepare("UPDATE reservas SET status = 'cancelado' WHERE id = ?").run(reserva.id);
  res.json({ mensagem: 'Reserva cancelada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Servidor rodando em http://localhost:' + PORT);
});
