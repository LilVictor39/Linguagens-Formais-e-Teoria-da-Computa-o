# Expressões Regulares em Linguagens Formais

Web app didático feito com React, TypeScript e Vite para demonstrar o funcionamento de expressões regulares no contexto de Linguagens Formais.

## Objetivo

A aplicação apresenta, de forma passo a passo:

- o que são linguagens regulares;
- a relação entre alfabeto, cadeias e Sigma estrela;
- conjunto vazio, cadeia vazia e símbolos;
- união, concatenação e fecho de Kleene;
- precedência de operadores;
- exemplos formais como `a(b|c)*`, `(ab|c)*`, `1*01*` e `(c|d)*cc(c|d)*`;
- exemplos práticos de regex em JavaScript;
- ponte com aplicações reais, como validação, busca, extração, filtragem e substituição.

Também há uma trilha guiada e um laboratório interativo onde o usuário altera uma expressão regular, flags e texto de entrada para observar as ocorrências encontradas. O app transforma o conteúdo em uma experiência de estudo: ideia principal, explicação simples, peças da regex, exemplos aceitos/rejeitados e desafios com feedback.

## Tecnologias

- React
- TypeScript
- Vite
- CSS responsivo

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Publicação

O projeto pode ser publicado na Vercel. Ao importar o repositório, use as configurações padrão de Vite:

- Build command: `npm run build`
- Output directory: `dist`

## Uso de IA generativa

O arquivo [SESSAO_IA.md](./SESSAO_IA.md) registra o teor da conversa com a IA usada para planejar e implementar a aplicação.

## Referência complementar

Foi usado como inspiração complementar o artigo da Informatec Digital sobre expressões regulares:

https://informatecdigital.com/pt/express%C3%B5es-regulares-regex/
