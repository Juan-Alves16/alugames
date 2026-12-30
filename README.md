# AluGames

Uma aplicação web para aluguel de boardgames, desenvolvida com HTML, CSS e JavaScript como parte de um curso que faço na Alura.

O projeto apresenta um catálogo de jogos e permite registrar o aluguel, definir a data de devolução e acompanhar o prazo restante diretamente pela interface.

## Demonstração

Para visualizar a aplicação, abra o arquivo `index.html` no navegador ou execute o projeto com um servidor local.

## Funcionalidades

- Exibição dos boardgames disponíveis para aluguel.
- Aluguel de um jogo com escolha da data prevista para devolução.
- Limite de aluguel entre a data atual e o próximo mês.
- Opção de definir a quantidade de horas quando a devolução ocorre no mesmo dia.
- Indicação visual dos jogos que estão alugados.
- Exibição do prazo restante em dias ou horas.
- Remoção automática de aluguéis cujo prazo já terminou.
- Confirmação antes de devolver um jogo.
- Persistência dos aluguéis no navegador usando `localStorage`.
- Layout responsivo para diferentes tamanhos de tela.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Web Storage API (`localStorage`)
- Google Fonts: Inter e Chakra Petch

## Como usar

1. Escolha um boardgame no catálogo.
2. Clique em **Alugar**.
3. Selecione a data prevista para devolução.
4. Se a devolução for no mesmo dia, escolha também a quantidade de horas.
5. Clique em **Continuar** para confirmar o aluguel.
6. Para devolver um jogo, clique em **Devolver** e confirme a ação.

## Como executar localmente

Este é um projeto front-end estático, portanto não é necessário instalar dependências.

### Opção 1: abrir diretamente

Clone ou baixe o repositório e abra o arquivo `index.html` no navegador.

### Opção 2: usar um servidor local

Abra a pasta no Visual Studio Code e inicie um servidor local, por exemplo, usando a extensão Live Server.

```bash
git clone https://github.com/Juan-Alves16/alugames.git
cd alugames
```

Depois, acesse no navegador o endereço local fornecido pelo servidor.

## Estrutura do projeto

```text
alugames/
├── css/
│   ├── _reset.css
│   └── main.css
├── img/
│   ├── fade_bar.svg
│   ├── hachuras.svg
│   ├── logo.svg
│   ├── monopoly.png
│   ├── takenoko.png
│   └── ticket_to_ride.png
├── js/
│   └── app.js
├── index.html
└── README.md
```

- `index.html`: estrutura do catálogo, telas de aluguel e confirmação de devolução.
- `css/`: estilos da aplicação, reset visual, cores, fontes e responsividade.
- `js/app.js`: lógica dos aluguéis, prazos, validações, persistência e devoluções.
- `img/`: logotipo, imagens dos jogos e elementos visuais da interface.

## Aprendizados

Este projeto pratica conceitos de desenvolvimento web como manipulação do DOM, eventos de formulário, validações, datas em JavaScript, armazenamento local, atualização dinâmica da interface e organização de estilos em CSS.

## Autor

Desenvolvido por [Juan Alves](https://github.com/Juan-Alves16).

## Licença

Este projeto foi criado para fins educacionais como parte de um curso da Alura.
