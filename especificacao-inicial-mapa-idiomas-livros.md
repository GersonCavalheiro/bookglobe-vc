# Mapa dos Idiomas dos Livros

## 1. Objetivo

Desenvolver uma aplicação web em React + Vite que permita pesquisar livros na Open Library, identificar o idioma da obra e destacar em um mapa os países onde esse idioma é falado.

A aplicação deve integrar:

- Open Library API, para busca de livros;
- REST Countries API, para consulta de países por idioma;
- Leaflet, para exibição do mapa interativo.

## 2. Funcionalidades obrigatórias

A aplicação deve permitir que o usuário:

1. Pesquise um livro pelo título.
2. Visualize uma lista de livros encontrados.
3. Selecione um livro da lista.
4. Veja informações básicas do livro:
   - título;
   - autor;
   - ano de publicação;
   - idioma;
   - capa, quando disponível.
5. Identifique o idioma principal do livro.
6. Consulte os países que falam esse idioma.
7. Exiba esses países em um mapa usando Leaflet.
8. Mostre uma mensagem adequada quando:
   - nenhum livro for encontrado;
   - o livro não possuir idioma informado;
   - não houver países associados ao idioma;
   - ocorrer erro de conexão com alguma API.

## 3. Funcionalidades opcionais

O grupo poderá implementar:

- favoritos usando `localStorage`;
- histórico de buscas;
- filtro por autor;
- exibição de mais de um idioma;
- lista lateral dos países destacados;
- botão para limpar o mapa;
- comparação entre dois livros e seus idiomas.

## 4. Tecnologias obrigatórias

O projeto deve usar:

- React;
- Vite;
- JavaScript;
- HTML;
- CSS;
- Leaflet;
- React Leaflet;
- `fetch` para consumo das APIs.

## 5. APIs utilizadas

### 5.1 Open Library

Usada para buscar livros.

Exemplo:

```text
https://openlibrary.org/search.json?q=dom+casmurro
```

Campos úteis:

- `title`
- `author_name`
- `first_publish_year`
- `language`
- `cover_i`

### 5.2 REST Countries

Usada para buscar países por idioma.

Exemplo:

```text
https://restcountries.com/v3.1/lang/portuguese
```

Campos úteis:

- `name.common`
- `capital`
- `region`
- `latlng`
- `languages`
- `flags`

## 6. Conversão de idiomas

Como a Open Library retorna códigos como `por`, `eng`, `spa` e `fre`, o sistema deve possuir uma tabela simples de conversão.

Exemplo:

```javascript
const languageMap = {
  por: "portuguese",
  eng: "english",
  spa: "spanish",
  fre: "french",
  ger: "german",
  ita: "italian"
};
```

## 7. Estrutura mínima da interface

A aplicação deve conter:

- título da aplicação;
- campo de busca;
- botão de pesquisa;
- área com resultados dos livros;
- área com detalhes do livro selecionado;
- mapa interativo;
- mensagens de erro ou aviso.

## 8. Estrutura sugerida do projeto

```text
src/
  components/
    SearchBar.jsx
    BookList.jsx
    BookDetails.jsx
    LanguageMap.jsx
    CountryList.jsx
  services/
    openLibraryService.js
    restCountriesService.js
  utils/
    languageMap.js
  App.jsx
  main.jsx
  App.css
```

## 9. Critérios de avaliação

O projeto será avaliado considerando:

1. Funcionamento correto da busca de livros.
2. Uso adequado da Open Library API.
3. Identificação correta do idioma.
4. Uso adequado da REST Countries API.
5. Exibição funcional do mapa com Leaflet.
6. Organização do código em componentes.
7. Tratamento de erros.
8. Clareza da interface.
9. Qualidade da apresentação final.
10. Participação equilibrada dos integrantes do grupo.

## 10. Entrega

O grupo deverá entregar:

- código-fonte do projeto;
- instruções para execução;
- breve relatório explicando:
  - APIs utilizadas;
  - principais componentes;
  - dificuldades encontradas;
  - exemplos de livros testados;
  - limitações da solução.

## 11. Execução esperada

O projeto deve ser executado com os comandos:

```bash
npm install
npm run dev
```

## 12. Resultado esperado

Ao final, a aplicação deve permitir que o usuário pesquise um livro, selecione uma obra e veja no mapa os países associados ao idioma principal do livro.
