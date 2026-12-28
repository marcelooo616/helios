---
name: importador-anti-spoiler
description: Fluxo seguro e silencioso para importar novos módulos, questões de fixação e simulados com gabaritos codificados em Base64 sem expor spoilers ao usuário.
---

# Importador Anti-Spoiler (Base64 -> TypeScript)

Esta skill define o procedimento obrigatório sempre que o usuário enviar novos módulos, seções, questões de fixação ou simulados acompanhados de um bloco de gabarito/análise codificado em **Base64**. O objetivo é integrar tudo de forma tipada sem revelar gabaritos, dificuldades ou análises ao aluno antes da resolução na plataforma.

---

## 1. Decodificação Silenciosa

- Decodifique o bloco Base64 exclusivamente via **Node.js** no terminal usando:

```js
const decodificado = Buffer.from(b64, 'base64').toString('utf8');
```

- **Nunca** decodifique o Base64 enviando o resultado para `stdout` (`console.log`) nem inspecione o JSON decodificado com `read_file` ou `Get-Content` no terminal.
- Execute um script temporário em Node.js (em `.tmp_import/` ou `scratch/`) que:
  1. Lê/decodifica o Base64 em memória (ou grava um JSON temporário apenas para processamento interno do próprio script).
  2. Faz o merge programático entre enunciados/alternativas e os campos decodificados.
  3. Escreve diretamente os arquivos `.ts` finais no diretório `src/data/moduloXX/`.
  4. Emite no terminal **apenas** a contagem de itens processados e o caminho dos arquivos gerados (zero conteúdo de gabarito).

---

## 2. Proibição Absoluta de Spoiler

- **PROIBIDO** exibir no terminal, em logs, em resumos ou na resposta final do chat:
  - Letras corretas (`correctLetter`).
  - Níveis individuais de dificuldade (`difficulty`) associados a números de questões.
  - Justificativas (`justification`) ou explicações de distratores (`distractorTechnique`, `errorExplanation`).
- Na resposta final ao usuário, informe apenas a confirmação padronizada:
  - *"Gabaritos e análises de distratores integrados com sucesso em [nome dos arquivos]"*
  - Seguida apenas pelos caminhos dos arquivos criados/atualizados e pelo resultado da validação (`npx tsc --noEmit` e `npm run build`).

---

## 3. Integração Tipada (`src/types/course.ts`)

O script de importação deve gerar objetos estritamente aderentes à interface `CesgranrioQuestion`:

- `id`: identificador único determinístico (ex.: `'m2-s1-q1'`, `'m2-final-q01'`).
- `topicTag`: etiqueta concisa e compatível com `analiseRaioX.ts`.
- `sectionId`: ID exato da seção de origem (ex.: `'mod2-sec3'`) para garantir o funcionamento direto do botão **"Revisar"** no Raio-X.
- `difficulty`: `'Fácil' | 'Média' | 'Difícil'`.
- `statement`: enunciado formatado conforme a regra de legibilidade abaixo.
- `options`: exatamente 5 objetos `{ letter: 'A' | 'B' | 'C' | 'D' | 'E', text, distractorTechnique?, errorExplanation? }`, garantindo que **todas as 4 alternativas incorretas** recebam `distractorTechnique` (um dos 6 valores literais de `src/types/course.ts`) e `errorExplanation`.
- `correctLetter`: `'A' | 'B' | 'C' | 'D' | 'E'`.
- `justification`: fundamentação objetiva decodificada.

---

## 4. Formatação de Enunciados (`TextoEnunciado.tsx`)

Antes de gravar os arquivos `.ts`, normalize os enunciados (`statement`) para evitar paredões de texto:
- Separe contextualização inicial e comando final com `\n\n`.
- Quando houver itens enumerados (`I`, `II`, `III`, `IV`, `Controle I`, `(1)`, `(2)`, `(3)`), estruture em **3 blocos** separados por `\n\n`, colocando **um item por linha (`\n`)** para destaque automático pelo componente `TextoEnunciado.tsx`.
- Preserve comandos negativos em negrito e caixa alta (`**EXCETO**`, `**INCORRETA**`, `**NÃO**`).

---

## 5. Organização dos Arquivos de Dados

- **Seções de aula:** um arquivo por seção em `src/data/moduloXX/secaoX_Y.ts` (sem limite artificial de 200 linhas em `src/data/`).
- **Fixação por seção:** quando mantida separada, usar `src/data/moduloXX/questoes/qX_Y.ts` e conectar em `practiceQuestions` da respectiva seção (ou declarar diretamente na seção se mantiver clareza).
- **Simulado final do módulo:** um arquivo único em `src/data/moduloXX/simuladoX.ts` (ex.: `simulado2.ts`), conectado a `finalExam` em `src/data/moduloXX.ts`.
- **Registro automático:** importar e adicionar o novo módulo ao array `modulosCurso` em `src/data/index.ts`.

---

## 6. Limpeza e Validação Obrigatória

1. **Remover temporários:** apague imediatamente qualquer JSON decodificado ou script temporário usado na importação.
2. **Validar build:** execute `npx tsc --noEmit` e `npm run build`, garantindo código de saída `0` sem erros ou sobras temporárias no repositório.
