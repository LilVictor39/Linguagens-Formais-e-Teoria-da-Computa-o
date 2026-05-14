import { useMemo, useState } from 'react'
import './App.css'

type Topic = {
  title: string
  goal: string
  teacherIdea: string
  plainIdea: string
  expression: string
  pieces: Array<{ symbol: string; meaning: string }>
  accepts: string[]
  rejects: string[]
  explanation: string[]
}

type Preset = {
  label: string
  pattern: string
  flags: string
  text: string
  explanation: string
  reading: string[]
}

type Challenge = {
  question: string
  answer: string
  tip: string
}

type PracticalUse = {
  title: string
  description: string
  pattern: string
}

const topics: Topic[] = [
  {
    title: 'Comece pela ideia de linguagem',
    goal: 'Entender que uma regex descreve um conjunto de cadeias.',
    teacherIdea:
      'Expressões regulares representam conjuntos regulares sobre um alfabeto Σ.',
    plainIdea:
      'Imagine uma regra que decide quais palavras entram em uma lista. Essa lista é a linguagem.',
    expression: 'Σ = {0, 1}; L = cadeias que terminam com 01',
    pieces: [
      { symbol: 'Σ', meaning: 'alfabeto, ou seja, símbolos permitidos' },
      { symbol: 'Σ*', meaning: 'todas as cadeias possíveis com esses símbolos' },
      { symbol: 'L', meaning: 'a parte de Σ* que obedece à regra' },
    ],
    accepts: ['01', '101', '1101'],
    rejects: ['10', '111', '102'],
    explanation: [
      'Primeiro escolhemos os símbolos permitidos: 0 e 1.',
      'Depois definimos a regra: precisa terminar com 01.',
      'Tudo que usa outro símbolo ou termina diferente fica fora.',
    ],
  },
  {
    title: 'Monte expressões com peças básicas',
    goal: 'Ver a definição recursiva sem ficar preso ao formato de slide.',
    teacherIdea:
      '∅, ε e cada σ ∈ Σ são expressões regulares; a partir delas criamos novas expressões.',
    plainIdea:
      'Você começa com peças pequenas e vai encaixando operações para construir regras maiores.',
    expression: '∅, ε, a, b, (x), x|y, xy, x*',
    pieces: [
      { symbol: '∅', meaning: 'não aceita nenhuma cadeia' },
      { symbol: 'ε', meaning: 'aceita a cadeia vazia' },
      { symbol: 'σ', meaning: 'aceita um símbolo do alfabeto' },
      { symbol: '(x)', meaning: 'agrupa uma expressão' },
    ],
    accepts: ['ε', 'a', 'b'],
    rejects: ['símbolo fora de Σ', 'cadeia fora da regra'],
    explanation: [
      'A definição é recursiva porque uma expressão nova pode nascer de expressões menores.',
      'Se x e y são expressões regulares, então x|y, xy e x* também são.',
      'Esse é o alicerce formal que aparece por trás das regex de programação.',
    ],
  },
  {
    title: 'Escolha, sequência e repetição',
    goal: 'Entender os três operadores mais importantes.',
    teacherIdea:
      'A união representa escolha, a concatenação representa sequência e o fecho de Kleene representa repetição.',
    plainIdea:
      'Com apenas “ou”, “depois” e “repete”, já conseguimos descrever muitas linguagens.',
    expression: 'a(b|c)*',
    pieces: [
      { symbol: 'a', meaning: 'a cadeia começa com a' },
      { symbol: '(b|c)', meaning: 'depois pode vir b ou c' },
      { symbol: '*', meaning: 'o bloco anterior pode repetir zero ou mais vezes' },
    ],
    accepts: ['a', 'ab', 'ac', 'abbc'],
    rejects: ['b', 'ba', 'ad'],
    explanation: [
      'O primeiro símbolo precisa ser a.',
      'Depois dele, só podem aparecer b ou c.',
      'Como existe *, essa parte final pode aparecer nenhuma, uma ou várias vezes.',
    ],
  },
  {
    title: 'Leia a precedência como uma ordem de montagem',
    goal: 'Evitar interpretações erradas quando não há parênteses.',
    teacherIdea:
      'A precedência é: fechamento primeiro, depois concatenação, por último união.',
    plainIdea:
      'Como na matemática, algumas operações grudam antes das outras. Parênteses servem para deixar claro.',
    expression: 'ab|c* = (ab) | (c*)',
    pieces: [
      { symbol: 'x*', meaning: 'maior precedência: fechamento' },
      { symbol: 'xy', meaning: 'precedência intermediária: concatenação' },
      { symbol: 'x|y', meaning: 'menor precedência: união' },
    ],
    accepts: ['ab', 'ε', 'c', 'cccc'],
    rejects: ['ac', 'bc', 'abc'],
    explanation: [
      'Primeiro lemos c*, porque o fechamento tem precedência mais alta.',
      'Depois lemos ab como concatenação.',
      'Por fim, a união separa as alternativas: ab ou c*.',
    ],
  },
  {
    title: 'Traduza enunciados formais',
    goal: 'Transformar enunciados em expressões regulares.',
    teacherIdea:
      'A linguagem com cadeias de 0 e 1 que possuem um 0 no meio pode ser representada por 1*01*.',
    plainIdea:
      'Leia da esquerda para a direita: vários 1, depois um 0 obrigatório, depois vários 1.',
    expression: '1*01*',
    pieces: [
      { symbol: '1*', meaning: 'zero ou mais símbolos 1' },
      { symbol: '0', meaning: 'um 0 obrigatório' },
      { symbol: '1*', meaning: 'zero ou mais símbolos 1 novamente' },
    ],
    accepts: ['0', '10', '011', '111011'],
    rejects: ['1', '00', '1010'],
    explanation: [
      'O 0 é o centro obrigatório da cadeia.',
      'Antes e depois dele só podem aparecer símbolos 1.',
      'Por isso 00 não passa: tem dois zeros.',
    ],
  },
  {
    title: 'Procure uma subpalavra',
    goal: 'Entender expressões que dizem “contém algo”.',
    teacherIdea:
      'Sobre Σ = {c,d}, a linguagem das cadeias que têm cc como subpalavra é (c|d)*cc(c|d)*.',
    plainIdea:
      'Pode vir qualquer coisa antes, mas em algum ponto precisa aparecer cc, e depois pode vir qualquer coisa.',
    expression: '(c|d)*cc(c|d)*',
    pieces: [
      { symbol: '(c|d)*', meaning: 'qualquer sequência de c ou d antes' },
      { symbol: 'cc', meaning: 'subpalavra obrigatória' },
      { symbol: '(c|d)*', meaning: 'qualquer sequência de c ou d depois' },
    ],
    accepts: ['cc', 'dcc', 'ccdd', 'dcdcc'],
    rejects: ['c', 'dc', 'dddd'],
    explanation: [
      'A expressão não exige que cc esteja no começo.',
      'Também não exige que cc esteja no fim.',
      'Ela só exige que cc apareça em algum lugar da cadeia.',
    ],
  },
]

const practicalUses: PracticalUse[] = [
  {
    title: 'Validar formato',
    description:
      'Conferir se uma entrada segue um padrão esperado, como e-mail, telefone ou código.',
    pattern: '^[\\w.%+-]+@[\\w.-]+\\.[A-Za-z]{2,}$',
  },
  {
    title: 'Buscar e extrair',
    description:
      'Encontrar trechos específicos dentro de textos maiores, como URLs, números ou identificadores.',
    pattern: 'https?://[\\w.-]+',
  },
  {
    title: 'Filtrar registros',
    description:
      'Separar linhas de logs, listas ou tabelas que obedecem a uma regra.',
    pattern: '^ERRO:.*$',
  },
  {
    title: 'Substituir texto',
    description:
      'Localizar partes repetitivas e trocar por outro formato em editores ou programas.',
    pattern: '\\s+',
  },
]

const presets: Preset[] = [
  {
    label: 'Termina com 01',
    pattern: '^[01]*01$',
    flags: 'gm',
    text: '01\n101\n111\n100\n1101\n102',
    explanation:
      'Linguagem sobre Σ = {0,1}: aceita cadeias binárias que terminam com 01.',
    reading: ['[01]*: qualquer sequência binária', '01: final obrigatório'],
  },
  {
    label: 'a(b|c)*',
    pattern: '^a(b|c)*$',
    flags: 'gm',
    text: 'a\nab\nac\nabbc\nb\nba\nad',
    explanation:
      'Começa com a e depois aceita qualquer quantidade de b ou c.',
    reading: ['a: começo obrigatório', '(b|c): escolha entre b e c', '*: repete zero ou mais vezes'],
  },
  {
    label: '1*01*',
    pattern: '^1*01*$',
    flags: 'gm',
    text: '0\n10\n011\n111011\n1\n00\n1010',
    explanation:
      'Qualquer quantidade de 1, depois um 0 obrigatório, depois qualquer quantidade de 1.',
    reading: ['1*: zero ou mais 1', '0: obrigatório', '1*: zero ou mais 1 no fim'],
  },
  {
    label: 'Contém cc',
    pattern: '^[cd]*cc[cd]*$',
    flags: 'gm',
    text: 'cc\ndcc\nccdd\ndcdcc\nc\ndc\ndddd',
    explanation:
      'Equivale a (c|d)*cc(c|d)*: cadeias sobre {c,d} que possuem cc como subpalavra.',
    reading: ['[cd]*: qualquer sequência antes', 'cc: subpalavra obrigatória', '[cd]*: qualquer sequência depois'],
  },
  {
    label: 'E-mail simples',
    pattern: '^[\\w.%+-]+@[\\w.-]+\\.[A-Za-z]{2,}$',
    flags: 'gm',
    text: 'aluno@email.com\nnome.sobrenome@dominio.com.br\nsem-arroba.com\nx@y',
    explanation:
      'Exemplo prático de validação de formato. Não prova que o e-mail existe, apenas verifica se parece estar no formato correto.',
    reading: ['^[\\w.%+-]+: nome do usuário', '@: separador obrigatório', '\\.: ponto antes do domínio final'],
  },
  {
    label: 'Extrair URL',
    pattern: 'https?://[\\w.-]+(?:\\.[A-Za-z]{2,6})?',
    flags: 'g',
    text: 'Acesse https://exemplo.com ou http://teste.org para saber mais.',
    explanation:
      'Exemplo de busca e extração: a regex encontra URLs dentro de um texto maior.',
    reading: ['http: começo fixo', 's?: s opcional', '://: separador', '[\\w.-]+: domínio'],
  },
]

const challenges: Challenge[] = [
  {
    question: 'Escreva a regex para cadeias que começam com a e depois têm apenas b ou c.',
    answer: '^a(b|c)*$',
    tip: 'Comece com a, agrupe b ou c, e use * para repetir.',
  },
  {
    question: 'Escreva a regex para qualquer quantidade de 1, depois 0, depois qualquer quantidade de 1.',
    answer: '^1*01*$',
    tip: 'O 0 fica no meio; os dois lados usam 1*.',
  },
  {
    question: 'Escreva a regex para cadeias sobre {c,d} que contêm cc.',
    answer: '^[cd]*cc[cd]*$',
    tip: 'Permita c ou d antes e depois de cc.',
  },
]

function App() {
  const [activeTopic, setActiveTopic] = useState(0)
  const [activePreset, setActivePreset] = useState(presets[0])
  const [pattern, setPattern] = useState(presets[0].pattern)
  const [flags, setFlags] = useState(presets[0].flags)
  const [text, setText] = useState(presets[0].text)
  const [activeChallenge, setActiveChallenge] = useState(0)
  const [challengeGuess, setChallengeGuess] = useState('')

  const topic = topics[activeTopic]
  const challenge = challenges[activeChallenge]
  const normalizedGuess = challengeGuess.trim()
  const isCorrect = normalizedGuess === challenge.answer

  const result = useMemo(() => {
    try {
      const safeFlags = Array.from(new Set(flags.replace(/[^dgimsuvy]/g, ''))).join('')
      const validationFlags = safeFlags.replace(/[gy]/g, '')
      const regex = new RegExp(pattern, validationFlags)
      const chains = text.split(/\r?\n/).filter((line) => line.length > 0)
      const testedChains = chains.map((chain) => ({
        value: chain,
        accepted: regex.test(chain),
      }))
      const acceptedCount = testedChains.filter((chain) => chain.accepted).length

      return {
        error: '',
        acceptedCount,
        rejectedCount: testedChains.length - acceptedCount,
        testedChains,
      }
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : 'Expressão inválida',
        acceptedCount: 0,
        rejectedCount: 0,
        testedChains: [],
      }
    }
  }, [flags, pattern, text])

  function applyPreset(preset: Preset) {
    setActivePreset(preset)
    setPattern(preset.pattern)
    setFlags(preset.flags)
    setText(preset.text)
  }

  return (
    <main className="app-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Linguagens Formais</p>
          <h1>Aprenda expressões regulares fazendo testes</h1>
          <p className="lead">
            Um roteiro interativo: cada regra vem com tradução em linguagem simples, peças da expressão, exemplos e prática.
          </p>
          <div className="hero-actions" aria-label="Atalhos da página">
            <a href="#trilha">Começar trilha</a>
            <a href="#laboratorio">Abrir laboratório</a>
          </div>
        </div>

        <div className="demo-machine" aria-label="Demonstração visual">
          <div className="machine-rule">
            <span>Regra</span>
            <strong>1*01*</strong>
          </div>
          <div className="machine-lane">
            <span className="sample accepted">10</span>
            <span className="arrow">passa</span>
          </div>
          <div className="machine-lane">
            <span className="sample rejected">00</span>
            <span className="arrow">não passa</span>
          </div>
        </div>
      </section>

      <section className="learning-flow" aria-label="Roteiro de aprendizagem">
        <div>
          <strong>1</strong>
          <span>Leia o enunciado</span>
        </div>
        <div>
          <strong>2</strong>
          <span>Quebre em peças</span>
        </div>
        <div>
          <strong>3</strong>
          <span>Teste cadeias</span>
        </div>
        <div>
          <strong>4</strong>
          <span>Explique a regra</span>
        </div>
      </section>

      <section className="guided-section" id="trilha" aria-label="Trilha guiada">
        <div className="section-heading">
          <p className="eyebrow">Trilha guiada</p>
          <h2>Conceitos formais em formato de prática</h2>
          <p>
            Cada etapa transforma a definição formal em uma ação: observar, montar, testar e explicar.
          </p>
        </div>

        <div className="topic-layout">
          <nav className="topic-list" aria-label="Etapas">
            {topics.map((item, index) => (
              <button
                className={index === activeTopic ? 'topic-button active' : 'topic-button'}
                key={item.title}
                onClick={() => setActiveTopic(index)}
                type="button"
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.title}
              </button>
            ))}
          </nav>

          <article className="topic-workbench">
            <div className="topic-header">
              <span className="tag">{topic.goal}</span>
              <h2>{topic.title}</h2>
            </div>

            <div className="teacher-note">
              <strong>Ideia principal</strong>
              <p>{topic.teacherIdea}</p>
            </div>

            <div className="plain-explain">
              <strong>Em português direto</strong>
              <p>{topic.plainIdea}</p>
            </div>

            <div className="expression-showcase">
              <span>Expressão da vez</span>
              <code>{topic.expression}</code>
            </div>

            <div className="piece-grid">
              {topic.pieces.map((piece) => (
                <div className="piece" key={`${topic.title}-${piece.symbol}-${piece.meaning}`}>
                  <strong>{piece.symbol}</strong>
                  <span>{piece.meaning}</span>
                </div>
              ))}
            </div>

            <div className="test-zone">
              <div>
                <strong>Aceita</strong>
                {topic.accepts.map((item) => (
                  <span className="sample accepted" key={`${topic.title}-ok-${item}`}>
                    {item}
                  </span>
                ))}
              </div>
              <div>
                <strong>Não aceita</strong>
                {topic.rejects.map((item) => (
                  <span className="sample rejected" key={`${topic.title}-no-${item}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <ol className="explain-steps">
              {topic.explanation.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      <section className="practice-section" aria-label="Aplicações práticas">
        <div className="section-heading">
          <p className="eyebrow">Ponte com programação</p>
          <h2>Para que isso serve fora da teoria?</h2>
          <p>
            A teoria explica como a linguagem é descrita. Na prática, regex aparece em validação, busca, extração, filtragem e substituição de texto.
          </p>
        </div>

        <div className="practice-grid">
          {practicalUses.map((item) => (
            <article className="practice-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <code>{item.pattern}</code>
            </article>
          ))}
        </div>

        <div className="syntax-strip" aria-label="Atalhos de sintaxe">
          <div>
            <strong>[0-9]</strong>
            <span>classe de caracteres</span>
          </div>
          <div>
            <strong>\d</strong>
            <span>qualquer dígito</span>
          </div>
          <div>
            <strong>+</strong>
            <span>uma ou mais vezes</span>
          </div>
          <div>
            <strong>?</strong>
            <span>zero ou uma vez</span>
          </div>
          <div>
            <strong>{`{n,m}`}</strong>
            <span>intervalo de repetições</span>
          </div>
        </div>
      </section>

      <section className="lab-section" id="laboratorio" aria-label="Laboratório de expressões regulares">
        <div className="section-heading">
          <p className="eyebrow">Laboratório</p>
          <h2>Teste as regras como um reconhecedor</h2>
          <p>
            Escreva uma cadeia por linha. O resultado mostra quais cadeias são aceitas e quais são rejeitadas pela expressão.
          </p>
        </div>

        <div className="preset-row">
          {presets.map((preset) => (
            <button
              className={preset.label === activePreset.label ? 'active-preset' : ''}
              key={preset.label}
              onClick={() => applyPreset(preset)}
              type="button"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="lab-grid">
          <label>
            Expressão
            <input
              aria-label="Expressão regular"
              onChange={(event) => setPattern(event.target.value)}
              spellCheck="false"
              value={pattern}
            />
          </label>

          <label>
            Flags
            <input
              aria-label="Flags"
              onChange={(event) => setFlags(event.target.value)}
              spellCheck="false"
              value={flags}
            />
          </label>

          <label className="text-input">
            Cadeias para testar
            <textarea
              aria-label="Cadeias para testar"
              onChange={(event) => setText(event.target.value)}
              spellCheck="false"
              value={text}
            />
          </label>

          <div className="result-panel">
            <div>
              <span className="tag">resultado</span>
              <h3>
                {result.error
                  ? 'Expressão inválida'
                  : `${result.acceptedCount} aceita(s), ${result.rejectedCount} rejeitada(s)`}
              </h3>
            </div>
            {result.error ? (
              <p className="error">{result.error}</p>
            ) : (
              <ul className="chain-results">
                {result.testedChains.length > 0 ? (
                  result.testedChains.map((chain, index) => (
                    <li className={chain.accepted ? 'chain accepted-chain' : 'chain rejected-chain'} key={`${chain.value}-${index}`}>
                      <strong>{chain.value}</strong>
                      <span>{chain.accepted ? 'aceita' : 'não aceita'}</span>
                    </li>
                  ))
                ) : (
                  <li className="chain empty-chain">Digite pelo menos uma cadeia para testar.</li>
                )}
              </ul>
            )}
            <div className="reading-box">
              <strong>Como ler</strong>
              {activePreset.reading.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <p className="explanation">{activePreset.explanation}</p>
          </div>
        </div>
      </section>

      <section className="challenge-section" aria-label="Prática guiada">
        <div className="section-heading">
          <p className="eyebrow">Prática guiada</p>
          <h2>Agora monte a regra</h2>
          <p>O objetivo é pensar no formato da linguagem antes de decorar símbolos.</p>
        </div>

        <div className="challenge-box">
          <div className="challenge-tabs" role="tablist" aria-label="Desafios">
            {challenges.map((item, index) => (
              <button
                className={index === activeChallenge ? 'active-preset' : ''}
                key={item.question}
                onClick={() => {
                  setActiveChallenge(index)
                  setChallengeGuess('')
                }}
                type="button"
              >
                Desafio {index + 1}
              </button>
            ))}
          </div>

          <p>{challenge.question}</p>
          <label>
            Sua resposta
            <input
              aria-label="Resposta do desafio"
              onChange={(event) => setChallengeGuess(event.target.value)}
              placeholder="Digite a regex aqui"
              spellCheck="false"
              value={challengeGuess}
            />
          </label>
          <div className={isCorrect ? 'feedback correct' : 'feedback'}>
            {normalizedGuess.length === 0
              ? challenge.tip
              : isCorrect
                ? 'Correto. Você descreveu a linguagem pedida.'
                : `Ainda não. Uma resposta possível é ${challenge.answer}`}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
