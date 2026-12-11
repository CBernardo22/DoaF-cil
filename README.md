# DoaFácil

Sistema web que conecta **doadores de alimentos** (pessoas, padarias, mercados, restaurantes) a **ONGs** que distribuem comida para quem precisa.

**ODS escolhida:** ODS 2 – Fome Zero e Agricultura Sustentável

**Problema social:** muitos alimentos ainda bons para consumo são jogados fora porque o doador não sabe para quem doar, enquanto ONGs têm dificuldade para encontrar doações perto do vencimento a tempo de usar.

## Integrantes

- Bernardo Coelho

## Como rodar o projeto

Pré-requisito: Node.js 22.13 ou superior.

```bash
npm install
npm start
```

Depois é só abrir http://localhost:3000 no navegador.

O banco de dados (SQLite) é criado automaticamente na primeira vez que o servidor roda, usando o arquivo `database/script.sql`.

## Deploy

Link do sistema: https://doafacil-xr64.onrender.com

## Documentação

1. [Contexto](docs/1-Contexto.md)
2. [Planejamento do Projeto](docs/2-Planejamento-Projeto.md)
3. [Especificação](docs/3-Especificacao.md)
4. [Projeto da Solução](docs/4-Projeto-Solucao.md)
5. [Interface do Sistema](docs/5-Interface.md)
6. [Conclusão](docs/6-Conclusao.md)
7. [Referências](docs/7-Referencias.md)

## Estrutura de pastas

```
database/   script SQL do banco
docs/       documentação do projeto
images/     imagens usadas na documentação
public/     front-end (HTML, CSS e JavaScript)
src/        back-end (API em Node.js + Express)
```
