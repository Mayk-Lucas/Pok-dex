# Projeto Pokédex

Uma aplicação web simples e interativa para explorar e visualizar Pokémons de diferentes gerações, consumindo a [PokéAPI](https://pokeapi.co/).

O projeto permite que o usuário navegue por uma lista paginada de Pokémons, filtre por geração e visualize detalhes de cada criatura em um modal.

## Funcionalidades Principais

* **Listagem de Pokémons:** Exibe cards com informações essenciais de cada Pokémon, como nome, ID, altura e peso.
* **Filtragem por Geração:** Um seletor permite carregar e exibir apenas os Pokémons de uma geração específica (ex: Geração 1, Geração 2, etc.).
* **Paginação Local:** A navegação por "Anterior" e "Próximo" permite que o usuário percorra a lista de Pokémons de forma paginada, com um número fixo de itens por página.
* **Detalhes em Modal:** Ao clicar em um card, um modal é exibido com informações mais detalhadas do Pokémon, como habilidades e estatísticas base.
* **Estilização por Tipo:** As cores de fundo dos tipos de Pokémon (elétrico, fogo, água, etc.) são aplicadas dinamicamente, facilitando a identificação.
* **Navegação Fluida:** O scroll da página é ajustado automaticamente para o topo ao mudar de página, proporcionando uma melhor experiência de usuário.

## Tecnologias Utilizadas

* **HTML5:** Estrutura semântica da página.
* **CSS3:** Estilização e responsividade, incluindo o design dos cards e do modal.
* **JavaScript (ES6+):** Lógica de consumo da API, manipulação do DOM e controle de estado para paginação e filtragem.

## Como Rodar o Projeto

É muito simples colocar o projeto em funcionamento:

1.  Clone este repositório ou baixe os arquivos `index.html`, `style.css` e `script.js`.
2.  Salve todos os três arquivos na mesma pasta.
3.  Abra o arquivo `index.html` em qualquer navegador web (Chrome, Firefox, Edge, etc.).

Como a aplicação é totalmente front-end, ela não requer servidor local para ser executada.

## Estrutura de Arquivos

/
├── index.html       (Estrutura da página)
├── style.css        (Estilos da aplicação)
└── script.js        (Lógica de consumo da API e interatividade)

**Autor**
Mayk Lucas

**Licença**
Este projeto está sob a licença [MIT](https://opensource.org/licenses/MIT).