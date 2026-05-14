# Sessão de Conversação com IA

## Pedido inicial

O usuário informou que precisava criar um web app para a disciplina de Linguagens Formais, com foco em expressões regulares, usando React, TypeScript e Vercel. Também explicou o enunciado do professor:

> Crie um web app que demonstre o funcionamento de expressões regulares. Esta atividade deve ser realizada em grupo de até quatro participantes, utilizando recursos de IA generativa. O código do web app deve ser distribuído em um repositório do Github e deve conter um arquivo markdown com todo o teor da sessão de conversação com a IA. A resposta da atividade deve ser a URL do Github ou a URL de acesso ao web app diretamente.

O usuário anexou transcrições em texto de aulas sobre expressões regulares, com trechos sobre:

- hierarquia de Chomsky;
- linguagens regulares;
- expressões regulares como formalismo ou notação;
- alfabeto Sigma e Sigma estrela;
- conjunto vazio;
- cadeia vazia;
- símbolos do alfabeto;
- união;
- concatenação;
- fecho de Kleene;
- precedência entre operadores;
- diferença entre a notação formal e regex em linguagens de programação.

## Resposta e plano da IA

A IA propôs transformar o projeto existente em um web app didático com React e TypeScript, aproveitando o conteúdo das transcrições das aulas. A IA verificou a estrutura local do projeto e constatou que já havia um projeto Vite criado, com `package.json`, `package-lock.json`, `node_modules`, `src/App.tsx`, `src/App.css` e `src/index.css`.

Como as dependências principais já estavam instaladas, a IA decidiu manter o projeto enxuto, sem adicionar bibliotecas desnecessárias.

## Implementação realizada com apoio da IA

A IA substituiu o template inicial do Vite por uma aplicação didática contendo:

- uma primeira seção visual com o tema "Expressões regulares, passo a passo";
- uma navegação por tópicos de aula;
- explicações sobre linguagens regulares, elementos básicos, operações, precedência e uso prático;
- exemplos formais como `Sigma = {0, 1}` e cadeias que terminam com `01`;
- um laboratório interativo para testar regex em JavaScript;
- presets prontos para números naturais, cadeias binárias que terminam com `01`, escolha entre `a` e `b`, e identificadores simples;
- exibição de ocorrências encontradas e posições no texto;
- tratamento de erro para expressões inválidas;
- layout responsivo em CSS.

## Arquivos alterados

- `src/App.tsx`: criação da aplicação, conteúdo didático e laboratório de regex.
- `src/App.css`: criação do layout, responsividade e estilo visual.
- `src/index.css`: estilos globais.
- `README.md`: documentação do projeto, execução e publicação.
- `SESSAO_IA.md`: registro da conversa e do uso de IA generativa.

## Orientações finais da IA

A IA recomendou validar o projeto com:

```bash
npm run build
```

Também orientou que, para entregar a atividade, o grupo pode subir o repositório no GitHub e publicar na Vercel. A resposta final ao professor pode ser a URL do GitHub ou a URL pública gerada pela Vercel.

## Segunda solicitação

O usuário pediu que o material ficasse mais didático e enviou um link de vídeo do YouTube como possível referência de estilo. A IA informou que não conseguiu acessar o conteúdo completo do vídeo pelo ambiente disponível, mas sugeriu seguir uma abordagem mais parecida com aula guiada: menos resumo e mais explicação passo a passo.

## Melhorias didáticas adicionadas

A IA atualizou a aplicação para incluir:

- roteiro visual de aprendizagem em quatro etapas;
- analogias para cada conceito;
- exemplos de cadeias aceitas e não aceitas;
- leitura passo a passo de cada expressão;
- presets com explicação humana da regex;
- mini-desafios para o aluno tentar escrever a expressão regular;
- feedback imediato para as respostas dos desafios.

Essas mudanças buscam aproximar a aplicação de uma aula interativa, em vez de apenas uma página de consulta.

## Terceira solicitação

O usuário enviou imagens dos slides usados pelo professor para explicar expressões regulares. Os slides apresentavam:

- notação alternativa desenvolvida por Kleene na década de 1950;
- definição recursiva de expressões regulares;
- conjunto vazio ∅;
- cadeia vazia ε;
- símbolo σ pertencente ao alfabeto Σ;
- operações `(x)`, `x | y`, `xy` e `x*`;
- tabela de precedência entre fechamento, concatenação e união;
- exemplos como `a(b|c)*`, `(ab|c)*`, `1*01*` e `(c|d)*cc(c|d)*`.

## Ajuste com base nos slides

A IA incorporou ao web app uma seção chamada "Pelos slides do professor", contendo a definição formal, a tabela de precedência e exemplos diretamente alinhados ao material da aula. Também adicionou novos presets no laboratório interativo para testar `1*01*` e cadeias que contêm `cc` como subpalavra.

## Quarta solicitação

O usuário observou que não queria que a aplicação parecesse "slides em formato de site", mas sim algo realmente didático.

## Redesenho didático

A IA reorganizou a aplicação para abandonar a estrutura de apresentação e assumir uma experiência de aprendizagem guiada. O conteúdo dos slides continuou sendo usado como base, mas foi transformado em:

- trilha interativa por tópicos;
- explicação em linguagem simples;
- "ideia da aula" conectando o conteúdo ao que o professor apresentou;
- peças da expressão regular com significado individual;
- exemplos aceitos e rejeitados;
- laboratório para testar cadeias;
- desafios para o aluno montar a expressão regular.

Com isso, a aplicação deixou de imitar slides e passou a funcionar como uma ferramenta de estudo.

## Quinta solicitação

O usuário enviou o artigo "Expressões regulares (RegEx): guia completo e exemplos", do site Informatec Digital, perguntando se ele poderia acrescentar algo ao projeto.

## Complemento prático

A IA consultou o artigo e identificou pontos úteis para complementar a aplicação:

- usos práticos de regex: validação, busca, extração, substituição e filtragem;
- caracteres literais;
- classes de caracteres, como `[0-9]`;
- metacaracteres, como `\d`;
- quantificadores, como `+`, `*`, `?` e `{n,m}`;
- exemplos práticos como validação de e-mail e extração de URL.

A IA acrescentou uma seção de "Ponte com programação", conectando a teoria de Linguagens Formais com aplicações reais em desenvolvimento, além de novos presets no laboratório para e-mail simples e extração de URL.
