if (localStorage.getItem('tipo') !== 'ong') {
  window.location.href = 'index.html';
}
document.getElementById('nomeUsuario').textContent = 'Olá, ' + localStorage.getItem('nome');

async function carregarDisponiveis() {
  const alimentos = await api('/api/alimentos');
  const tabela = document.getElementById('tabelaDisponiveis');
  tabela.innerHTML = '';

  if (alimentos.length === 0) {
    tabela.innerHTML = '<tr><td colspan="5">Nenhum alimento disponível no momento.</td></tr>';
    return;
  }

  alimentos.forEach(a => {
    let validade = formatarData(a.validade);
    if (a.dias <= 3) {
      validade += ' <span class="aviso">(vence em ' + a.dias + ' dia(s))</span>';
    }
    tabela.innerHTML += `
      <tr>
        <td>${a.nome}</td>
        <td>${a.doador}</td>
        <td>${a.disponivel} ${a.unidade}</td>
        <td>${validade}</td>
        <td>
          <input type="number" id="qtd${a.id}" min="1" max="${a.disponivel}" value="1">
          <button onclick="reservar(${a.id})">Reservar</button>
        </td>
      </tr>`;
  });
}

async function carregarReservas() {
  const reservas = await api('/api/reservas');
  const tabela = document.getElementById('tabelaReservas');
  tabela.innerHTML = '';

  if (reservas.length === 0) {
    tabela.innerHTML = '<tr><td colspan="6">Você ainda não fez reservas.</td></tr>';
    return;
  }

  reservas.forEach(r => {
    let botao = '';
    if (r.status === 'reservado') {
      botao = `<button class="vermelho" onclick="cancelar(${r.id})">Cancelar</button>`;
    }
    tabela.innerHTML += `
      <tr>
        <td>${r.alimento}</td>
        <td>${r.doador}</td>
        <td>${r.telefone_doador || '-'}</td>
        <td>${r.quantidade} ${r.unidade}</td>
        <td>${r.status}</td>
        <td>${botao}</td>
      </tr>`;
  });
}

async function reservar(id) {
  try {
    await api('/api/reservas', 'POST', {
      alimentoId: id,
      quantidade: document.getElementById('qtd' + id).value
    });
    mostrarMensagem('msg', 'Reserva feita! Combine a retirada com o doador.', 'sucesso');
    carregarDisponiveis();
    carregarReservas();
  } catch (erro) {
    mostrarMensagem('msg', erro.message, 'erro');
  }
}

async function cancelar(id) {
  try {
    await api('/api/reservas/' + id + '/cancelar', 'PUT');
    carregarDisponiveis();
    carregarReservas();
  } catch (erro) {
    mostrarMensagem('msg', erro.message, 'erro');
  }
}

carregarDisponiveis();
carregarReservas();
