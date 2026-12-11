# Especificação do Projeto

## Histórias de Usuário

| ID | Como... | Quero... | Para... |
|---|---|---|---|
| HU01 | doador ou ONG | criar uma conta | usar o sistema |
| HU02 | usuário | fazer login | acessar minhas informações |
| HU03 | doador | cadastrar um alimento | disponibilizar para as ONGs |
| HU04 | doador | ver minhas doações | saber o que ainda está disponível |
| HU05 | doador | excluir um alimento | corrigir um cadastro errado |
| HU06 | ONG | ver os alimentos disponíveis | saber o que posso buscar |
| HU07 | ONG | reservar um alimento | garantir que ele seja meu |
| HU08 | ONG | cancelar uma reserva | liberar o alimento se não puder buscar |
| HU09 | doador | confirmar a retirada | registrar que a doação foi entregue |
| HU10 | usuário | editar meu perfil e senha | manter meus dados atualizados |

## Requisitos Funcionais

| ID | Descrição | Prioridade |
|---|---|---|
| RF-01 | O sistema deve permitir o cadastro de usuários do tipo doador ou ONG | Alta |
| RF-02 | O sistema deve permitir login com e-mail e senha | Alta |
| RF-03 | O sistema deve permitir que o doador cadastre alimentos com nome, quantidade, unidade e validade | Alta |
| RF-04 | O sistema deve listar as doações do doador com a quantidade disponível | Alta |
| RF-05 | O sistema deve permitir que o doador exclua um alimento sem reservas | Média |
| RF-06 | O sistema deve listar para a ONG os alimentos disponíveis | Alta |
| RF-07 | O sistema deve permitir que a ONG reserve uma quantidade de um alimento | Alta |
| RF-08 | O sistema deve permitir que a ONG cancele uma reserva ativa | Média |
| RF-09 | O sistema deve permitir que o doador confirme a retirada de uma reserva | Alta |
| RF-10 | O sistema deve permitir editar nome, e-mail e telefone | Média |
| RF-11 | O sistema deve permitir alterar a senha | Média |

## Requisitos Não Funcionais

| ID | Descrição |
|---|---|
| RNF-01 | O sistema deve funcionar nos navegadores Chrome, Firefox e Edge |
| RNF-02 | As senhas devem ser salvas criptografadas (hash) no banco |
| RNF-03 | O sistema deve usar uma API REST com respostas em JSON |
| RNF-04 | As páginas devem ser utilizáveis em celular |
| RNF-05 | Somente usuários logados podem acessar as funcionalidades internas |

## Regras de Negócio

| ID | Regra |
|---|---|
| RN-01 | Não é permitido cadastrar dois usuários com o mesmo e-mail |
| RN-02 | A senha deve ter no mínimo 6 caracteres |
| RN-03 | Não é permitido cadastrar alimento com validade vencida |
| RN-04 | A quantidade do alimento e da reserva deve ser maior que zero |
| RN-05 | A quantidade disponível é calculada como: quantidade cadastrada − soma das reservas não canceladas |
| RN-06 | A ONG não pode reservar mais do que a quantidade disponível |
| RN-07 | Alimentos vencidos ou sem quantidade disponível não aparecem para as ONGs |
| RN-08 | Alimentos que vencem em até 3 dias recebem um aviso de prioridade |
| RN-09 | Só o doador pode cadastrar alimentos e só a ONG pode fazer reservas |
| RN-10 | Um alimento com reservas não pode ser excluído |
| RN-11 | Só reservas com status "reservado" podem ser canceladas ou confirmadas como retiradas |
