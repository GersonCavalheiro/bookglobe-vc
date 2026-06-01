# Relatório do Projeto: BookGlobe

## 1. Visão Geral
O **BookGlobe** é uma aplicação web interativa em React (Vite) que permite aos usuários pesquisar livros, identificar o idioma principal de cada obra e visualizar em um mapa interativo (Leaflet) todos os países que compartilham desse idioma oficial.

A aplicação conta com um design moderno escuro (*Cyber Obsidian*), transições suaves e recursos adicionais como salvamento de favoritos (via `localStorage`) e histórico de buscas recentes.

---

## 2. APIs Utilizadas

### 2.1 Open Library API
* **Função**: Consulta e busca de livros através de termos textuais (como título).
* **Endpoint Principal**: `https://openlibrary.org/search.json?q={termo}&limit=50`
* **Campos Utilizados**:
  * `title`: Título do livro.
  * `author_name`: Lista de autores.
  * `first_publish_year`: Ano da primeira publicação.
  * `language`: Códigos de idioma em formato ISO-639-2 (ex: `por`, `eng`, `spa`).
  * `cover_i`: Identificador numérico da capa para obter as imagens no servidor de capas da Open Library (`https://covers.openlibrary.org/b/id/{id}-L.jpg`).
  * `publisher`: Lista de editoras.

### 2.2 REST Countries API
* **Função**: Busca de países que têm determinado idioma como oficial.
* **Endpoint Principal**: `https://restcountries.com/v3.1/lang/{nome_do_idioma_em_ingles}`
* **Campos Utilizados**:
  * `name.common` e `name.official`: Nomes comum e oficial do país.
  * `capital`: Capital do país.
  * `region` e `subregion`: Continente e subdivisão geográfica.
  * `latlng`: Coordenadas geográficas `[latitude, longitude]`.
  * `flags`: URLs da bandeira (SVG ou PNG).
  * `population`: População total.
  * `languages`: Dicionário com todos os idiomas falados no país.

---

## 3. Principais Componentes e Arquitetura

O projeto segue a estrutura de componentes recomendada e organizada:

```text
src/
  components/
    SearchBar.jsx      # Campo de busca e feedback de carregamento.
    BookList.jsx       # Lista os livros encontrados com badges de idioma.
    BookDetails.jsx    # Painel com metadados do livro e análise de distribuição.
    LanguageMap.jsx    # Mapa interativo com Leaflet e MapController (centralização automática).
    CountryList.jsx    # Lista lateral/grid dos países destacados com dados e clique interativo.
  services/
    openLibraryService.js   # Comunicação com a API de livros.
    restCountriesService.js # Comunicação com a API de países.
  utils/
    languageMap.js     # Tabela de conversão ISO-639-2 para nomes em inglês.
  App.jsx              # Coordenador de estado global.
  main.jsx             # Inicialização do React.
  index.css            # Variáveis CSS globais, reset e tema escuro.
  App.css              # Estilos de layout e barras de ferramentas.
```

### Destaques da Arquitetura:
* **MapController**: Componente interno do `LanguageMap.jsx` que escuta alterações nos países correspondentes e reposiciona a câmera do mapa (`fitBounds`) de maneira suave, melhorando a experiência do usuário. Ele também centraliza em um país específico quando clicado na lista lateral.
* **CircleMarker**: Em vez de pins clássicos (que geravam problemas de carregamento de ícone PNG no Vite), foram usados marcadores vetoriais SVG circulares. O raio de cada círculo é calculado dinamicamente de acordo com a raiz quadrada da população do país, dando uma dimensão visual das maiores nações falantes daquele idioma.

---

## 4. Dificuldades Encontradas e Soluções

1. **Compatibilidade React 19**: A versão mais recente do Vite inicializa com React 19. Algumas versões mais antigas do `react-leaflet` possuíam conflitos de dependências.
   * *Solução*: Instalou-se a versão `5.0.0` do `react-leaflet`, que suporta nativamente o React 19.
2. **Normalização de Códigos de Idioma**: A Open Library retorna códigos como `por`, `eng` ou `spa`, enquanto a REST Countries API exige o nome do idioma por extenso em inglês (`portuguese`, `english`, `spanish`).
   * *Solução*: Desenvolveu-se a utilidade `languageMap.js` contendo uma tabela abrangente de tradução de códigos de 3 letras para o nome em inglês aceito pela API.
3. **Tratamento de 404 da REST Countries API**: Quando nenhum país fala um determinado idioma (ou em caso de idiomas extintos/construídos), a API REST Countries retorna status 404.
   * *Solução*: O serviço `restCountriesService.js` trata o erro de forma assíncrona e retorna uma lista vazia sem quebrar a execução ou exibir popups invasivos de erro.
4. **Permissões de Arquivos no Docker**: Rodar o Docker como `root` criava arquivos em `node_modules` que o usuário local do sistema operacional não conseguia manipular ou compilar fora do contêiner.
   * *Solução*: As execuções do Docker foram parametrizadas com o ID de usuário do sistema (`-u 1000:1000`) para preservar a propriedade correta das dependências e arquivos.

---

## 5. Exemplos de Livros Testados

* **Exemplo 1**: *Dom Casmurro* (Machado de Assis)
  * **Idioma identificado**: `por` (Portuguese).
  * **Países destacados**: Brasil, Portugal, Angola, Moçambique, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe, Timor-Leste, Guiné Equatorial.
* **Exemplo 2**: *Harry Potter and the Philosopher's Stone* (J.K. Rowling)
  * **Idioma identificado**: `eng` (English).
  * **Países destacados**: Estados Unidos, Reino Unido, Canadá, Austrália, África do Sul, Índia, Nova Zelândia, Irlanda, Nigéria, Singapura, entre dezenas de outros.
* **Exemplo 3**: *Don Quixote* (Miguel de Cervantes)
  * **Idioma identificado**: `spa` (Spanish).
  * **Países destacados**: Espanha, México, Argentina, Colômbia, Peru, Chile, Venezuela, etc.
* **Exemplo 4**: *Le Petit Prince* (Antoine de Saint-Exupéry)
  * **Idioma identificado**: `fre` ou `fra` (French).
  * **Países destacados**: França, Canadá, Bélgica, Suíça, Senegal, Madagáscar, Camarões, Haiti, etc.

---

## 6. Limitações da Solução

* **Idiomas de Livros Multilíngues**: Livros que possuem mais de um idioma cadastrado na Open Library exibem apenas o primeiro idioma retornado no array como primário para simplificar a plotagem.
* **Idiomas Sem Países Modernos (Mortos/Históricos)**: Livros escritos em latim (`lat`), grego clássico ou sânscrito não exibem países no mapa, pois a REST Countries API mapeia apenas estados modernos. O sistema lida com isso exibindo uma mensagem informativa: *"Nenhum país encontrado para o idioma Latin"*.
* **Dependência de Chave de Dicionário**: Se o código do idioma não constar na tabela local de tradução `languageMap.js` (como dialetos locais pouco comuns), a conversão falha. Para contornar, o badge exibe o código original em caixa alta (ex: `HEB`).

---

## 7. Instruções para Execução

### Pré-requisitos
* Node.js (v18+) e npm instalados localmente.

### Passos
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse a URL fornecida no terminal (normalmente `http://localhost:5173`).
