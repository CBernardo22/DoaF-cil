# 1. Introdução

Este trabalho apresenta o desenvolvimento do DoaFácil, um sistema web para automatizar o processo de doação de alimentos entre doadores e ONGs.

## 1.1 Contextualização

A fome continua sendo um problema mundial e por isso faz parte dos Objetivos de Desenvolvimento Sustentável da ONU (ODS 2 – Fome Zero). Ao mesmo tempo, uma grande quantidade de comida é desperdiçada: segundo a FAO, cerca de um terço dos alimentos produzidos no mundo é perdido ou desperdiçado.

No Brasil a situação é parecida. Ainda existem famílias em insegurança alimentar (IBGE, 2024) e, por outro lado, mercados, padarias e restaurantes descartam todos os dias alimentos que ainda estão próprios para consumo, principalmente os que estão perto da data de validade.

Muitas ONGs fazem a ponte entre quem tem comida sobrando e quem precisa, mas esse contato normalmente é feito por telefone ou WhatsApp, sem nenhuma organização.

## 1.2 Problema

O doador que quer doar um alimento não sabe qual ONG precisa dele, e a ONG não fica sabendo das doações disponíveis a tempo. Sem um controle, acontecem problemas como:

- alimentos que vencem antes de serem retirados;
- duas ONGs combinando de buscar o mesmo alimento;
- falta de registro do que foi doado e retirado.

## 1.3 Objetivo Geral

Desenvolver um sistema web que automatize o processo de doação de alimentos, permitindo que doadores cadastrem alimentos e que ONGs reservem e retirem essas doações de forma organizada.

### 1.3.1 Objetivos Específicos

- Implementar o cadastro e login de doadores e ONGs;
- Permitir o cadastro de alimentos com quantidade e data de validade;
- Desenvolver o controle de reservas, impedindo reservas acima da quantidade disponível;
- Avisar quando um alimento estiver perto de vencer, para que seja retirado com prioridade.

## 1.4 Justificativas

Organizar as doações em um só lugar diminui o desperdício e faz a comida chegar mais rápido a quem precisa. Para o doador, o sistema facilita doar sem precisar procurar ONGs. Para a ONG, mostra em tempo real o que está disponível. Além disso, o projeto contribui diretamente com a ODS 2.

# 2. Participantes do Processo

**Doador**
- Idade entre 25 e 60 anos;
- Pode ser pessoa física ou um responsável por estabelecimento (padaria, mercado, restaurante);
- Escolaridade variada, do ensino médio ao superior;
- Usa celular e internet no dia a dia, mas não necessariamente tem muita experiência com sistemas;
- **Papel no sistema:** cadastra os alimentos que quer doar e confirma quando a ONG fez a retirada.

**ONG (responsável/voluntário)**
- Idade entre 20 e 60 anos;
- Geralmente são voluntários ou coordenadores de instituições sociais;
- Conhecem bem a necessidade das famílias atendidas;
- **Papel no sistema:** consulta os alimentos disponíveis, faz reservas e combina a retirada com o doador.

# Lista Macro de Funcionalidades (Backlog Inicial)

1. **Cadastro de Usuário** – doador ou ONG cria uma conta.
2. **Login** – acesso ao sistema com e-mail e senha.
3. **Cadastro de Alimento** – doador informa alimento, quantidade, unidade e validade.
4. **Minhas Doações** – doador vê os alimentos cadastrados e quanto ainda está disponível.
5. **Exclusão de Alimento** – doador exclui alimento que ainda não foi reservado.
6. **Alimentos Disponíveis** – ONG vê os alimentos que ainda não venceram e têm estoque.
7. **Reserva de Alimento** – ONG reserva uma quantidade de um alimento.
8. **Cancelamento de Reserva** – ONG cancela uma reserva.
9. **Confirmação de Retirada** – doador confirma que a ONG buscou o alimento.
10. **Perfil do Usuário** – visualizar e editar nome, e-mail e telefone.
11. **Alteração de Senha** – trocar a senha da conta.
