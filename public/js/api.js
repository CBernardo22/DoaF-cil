// funcao usada por todas as paginas para chamar a API
async function api(url, metodo = 'GET', dados = null) {
  const opcoes = {
    method: metodo,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': localStorage.getItem('token') || ''
    }
  };
  if (dados) {
    opcoes.body = JSON.stringify(dados);
  }

  const resposta = await fetch(url, opcoes);
  const json = await resposta.json();

  if (resposta.status === 401 && !url.includes('login')) {
    localStorage.clear();
    window.location.href = 'index.html';
  }
  if (!resposta.ok) {
    throw new Error(json.erro);
  }
  return json;
}

function mostrarMensagem(id, texto, tipo) {
  const el = document.getElementById(id);
  el.textContent = texto;
  el.className = 'mensagem ' + tipo;
}

function sair() {
  localStorage.clear();
  window.location.href = 'index.html';
}

function formatarData(data) {
  const partes = data.split('-');
  return partes[2] + '/' + partes[1] + '/' + partes[0];
}
