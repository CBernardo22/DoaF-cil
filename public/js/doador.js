if (localStorage.getItem('tipo') !== 'doador') {
  window.location.href = 'index.html';
}
document.getElementById('nomeUsuario').textContent = 'Olá, ' + localStorage.getItem('nome');

async function carregarAlimentos() {
  const alimentos = await api('/api/alimentos/meus');
  const tabela = document.getElementById('tabelaAlimentos');
  tabela.innerHTML = '';

  if (alimentos.length === 0) {
    tabela.innerHTML = '<tr><td colspan="5">Nenhuma doação cadastrada.</td></tr>';
    return;
  }

  alimentos.forEach(a => {
    let validade = formatarData(a.validade);
    if (a.dias < 0) {
      validade += ' <span class="erro">(vencido)</span>';
    } else if (a.dias <= 3) {
      validade += ' <span class="aviso">(vence em ' + a.dias + ' dia(s))</span>';
    }

    tabela.innerHTML += `
      <tr>
        <td>${a.nome}</td>
        <td>${a.quantidade} ${a.unidade}</td>
        <td>${a.disponivel} ${a.unidade}</td>
        <td>${validade}</td>
        <td><button class="vermelho" onclick="excluir(${a.id})">Excluir</button></td>
      </tr>`;
  });
}

async function carregarReservas() {
  const reservas = await api('/api/reservas');
  const tabela = document.getElementById('tabelaReservas');
  tabela.innerHTML = '';

  if (reservas.length === 0) {
    tabela.innerHTML = '<tr><td colspan="6">Nenhuma reserva ainda.</td></tr>';
    return;
  }

  reservas.forEach(r => {
    let botao = '';
    if (r.status === 'reservado') {
      botao = `<button onclick="confirmarRetirada(${r.id})">Confirmar retirada</button>`;
    }
    tabela.innerHTML += `
      <tr>
        <td>${r.ong}</td>
        <td>${r.telefone_ong || '-'}</td>
        <td>${r.alimento}</td>
        <td>${r.quantidade} ${r.unidade}</td>
        <td>${r.status}</td>
        <td>${botao}</td>
      </tr>`;
  });
}

document.getElementById('formAlimento').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/alimentos', 'POST', {
      nome: document.getElementById('nome').value,
      quantidade: document.getElementById('quantidade').value,
      unidade: document.getElementById('unidade').value,
      validade: document.getElementById('validade').value
    });
    mostrarMensagem('msg', 'Doação cadastrada!', 'sucesso');
    document.getElementById('formAlimento').reset();
    carregarAlimentos();
  } catch (erro) {
    mostrarMensagem('msg', erro.message, 'erro');
  }
});

async function excluir(id) {
  try {
    await api('/api/alimentos/' + id, 'DELETE');
    carregarAlimentos();
  } catch (erro) {
    mostrarMensagem('msg', erro.message, 'erro');
  }
}

async function confirmarRetirada(id) {
  try {
    await api('/api/reservas/' + id + '/retirar', 'PUT');
    carregarReservas();
  } catch (erro) {
    mostrarMensagem('msg', erro.message, 'erro');
  }
}

carregarAlimentos();
carregarReservas();
