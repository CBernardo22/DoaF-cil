# 6. Conclusão

## Síntese dos resultados

O DoaFácil foi desenvolvido e atende ao objetivo de organizar as doações de alimentos entre doadores e ONGs. O sistema permite o cadastro e login dos dois tipos de usuário, o cadastro de alimentos, a reserva pelas ONGs e a confirmação da retirada, passando por todas as camadas: front-end, API e banco de dados.

## Conexão com a ODS 2

O sistema contribui com a ODS 2 (Fome Zero) porque ajuda a evitar que alimentos ainda bons sejam jogados fora e faz com que eles cheguem às ONGs que atendem pessoas em situação de insegurança alimentar. O aviso de alimentos perto do vencimento ajuda a priorizar o que precisa ser retirado primeiro.

## Limitações

- Não há busca por localização, então a ONG não sabe se o doador está perto;
- A retirada é combinada por telefone, fora do sistema;
- Não existe recuperação de senha por e-mail;
- O SQLite é suficiente para o projeto, mas não para muitos usuários ao mesmo tempo.

## Trabalhos futuros

- Filtrar alimentos por cidade ou distância;
- Enviar notificações por e-mail ou WhatsApp quando surgir uma doação;
- Criar relatórios de quantos quilos foram doados;
- Fazer uma versão mobile.

## Lições aprendidas

Aprendi a organizar um projeto em sprints, a controlar as tarefas no Kanban e a integrar front-end, back-end e banco de dados. Também percebi a importância de definir bem as regras de negócio antes de programar, porque elas mudam bastante o código da API.
