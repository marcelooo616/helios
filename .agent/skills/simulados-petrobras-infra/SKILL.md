---
name: simulados-petrobras-infra
description: Padrão obrigatório para criação de questões de fixação e simulados no estilo Fundação Cesgranrio (Petrobras - Analista de Sistemas - Infraestrutura / Ênfase 5) nesta plataforma.
---

# Simulados Petrobras Infraestrutura (Fundação Cesgranrio)

Esta skill define as regras obrigatórias para redigir, estruturar, tipar e organizar todas as questões de fixação (`practiceQuestions`) e simulados finais (`finalExam`) da plataforma de estudos CCNA ITN.

---

## 1. Alinhamento de Banca e Cargo

- **Cargo foco:** Analista de Sistemas — Infraestrutura (Ênfase 5 — Petrobras).
- **Banca examinadora:** Fundação Cesgranrio.
- **Estilo obrigatório:** Questões técnicas objetivas, diretas e baseadas em aplicação prática de arquitetura de redes, protocolos, operação, segurança e diagnóstico.
- **Formatos PROIBIDOS:**
  - Proibido o formato Certo/Errado (estilo Cebraspe).
  - Proibidas pegadinhas filosóficas, ambiguidades puramente linguísticas ou jogos semânticos artificiais (estilo FGV).

---

## 2. Estrutura do Enunciado e Alternativas

### Enunciado (`statement`)
- Contextualização curta e funcional: apresente um cenário corporativo ou operacional real (topologia, incidente de rede, trecho de log, saída de comando CLI Cisco IOS ou tabela comparativa).
- **Proibido gerar "paredões de texto":** separe sempre a contextualização inicial do comando final usando `\n\n`.
- **Itens enumerados em lista obrigatória:** sempre que um enunciado contiver afirmações, requisitos, controles, logs ou etapas enumeradas (`I`, `II`, `III`, `Controle I`, `(1)`, `(2)`, `(3)`), estruture o `statement` em **3 blocos separados por `\n\n`**, colocando **um item por linha (`\n`)**:
  1. Contextualização inicial.
  2. Lista dos itens enumerados, um por linha (ex.: `\n(1) ...\n(2) ...\n(3) ...` ou `\nControle I — ...\nControle II — ...`). O componente `TextoEnunciado` destacará automaticamente cada item.
  3. Frase de comando final isolada abaixo da lista.
- **Comandos negativos:** sempre escreva em **caixa alta** e envolva com marcação Markdown `**...**` para destaque visual seguro pelo componente `TextoEnunciado` (ex.: `**EXCETO**`, `**INCORRETA**`, `**NÃO**`).

### Alternativas (`options`)
- Exatamente **5 alternativas** (`A`, `B`, `C`, `D`, `E`), com **apenas uma correta**.
- **Paralelismo visual e gramatical:** todas as 5 alternativas devem ter extensão aproximada, mesma estrutura sintática (ex.: todas começando por substantivo, verbo no infinitivo ou oração equivalente) e mesmo nível de detalhamento técnico. A alternativa correta **não pode** ser visivelmente maior ou mais explicativa que as incorretas.

---

## 3. Equilíbrio de Gabarito e Distribuição de Dificuldade

### Gabarito (`correctLetter`)
- Distribua as respostas corretas de forma equilibrada entre `A`, `B`, `C`, `D` e `E` ao longo de cada bloco ou simulado.
- **Regra de sequência:** nunca repita a mesma letra de gabarito mais de **2 vezes seguidas** (ex.: proibido `C, C, C`).

### Quantidade e Dificuldade (`difficulty`)
- **Fixação por seção (`practiceQuestions`):** de **3 a 4 questões** referentes exclusivamente ao conteúdo daquela seção.
- **Simulado Final do Módulo (`finalExam`):** exatamente **10 questões**, respeitando a proporção:
  - **30% `'Fácil'`** (3 questões)
  - **50% `'Média'`** (5 questões)
  - **20% `'Difícil'`** (2 questões)
- Valores aceitos em `Difficulty`: `'Fácil' | 'Média' | 'Difícil'`.

---

## 4. Tipagem Estrita e Análise dos Distratores (`src/types/course.ts`)

Todas as questões devem aderir à interface `CesgranrioQuestion`:

- `id`: identificador único e determinístico (ex.: `'m1-s1-q1'`, `'m1-final-q01'`).
- `topicTag`: etiqueta concisa do assunto (ex.: `'Topologia Física vs Lógica'`, `'QoS'`, `'LAN vs WAN'`), usada pelo Raio-X para agrupar erros.
- `sectionId` (recomendado em simulados finais): ID exato da seção (ex.: `'mod1-sec3'`) para garantir que o botão **"Revisar"** no Raio-X aponte exatamente para a seção correspondente.
- `justification`: fundamentação técnica objetiva explicando por que a alternativa `correctLetter` está correta.

### Regra Obrigatória para as 4 Alternativas Incorretas
Cada uma das 4 opções erradas **DEVE** preencher obrigatoriamente:
1. `distractorTechnique`: exatamente um dos 6 valores literais definidos em `src/types/course.ts`:
   - `'Erro de etapa intermediária'`
   - `'Inversão de conceitos irmãos'`
   - `'Meia-verdade'`
   - `'Restrição ou generalização indevida'`
   - `'Extrapolação ou redução textual'`
   - `'Troca de unidade ou sinal'`
2. `errorExplanation`: explicação objetiva apontando o erro técnico exato da alternativa (sem frases genéricas como "alternativa incorreta").

---

## 5. Rigor Técnico e Veracidade

- **Nunca inventar** normas, números de RFCs, portas TCP/UDP, comandos Cisco IOS, parâmetros de configuração ou limites de protocolo inexistentes.
- Em saídas de CLI (`show ip interface brief`, `show cdp neighbors`, `ping`, `traceroute`, ACLs), utilize exclusivamente sintaxe e campos reais do Cisco IOS e ferramentas padrão.

---

## 6. Organização Modular dos Arquivos de Dados

- **Sem limite artificial de linhas em `src/data/`:** arquivos de conteúdo didático, questões de fixação e simulados estão **dispensados** do limite de 200 linhas. Priorize **qualidade técnica, clareza e completude** no conteúdo das aulas, nos enunciados, nas justificativas e na análise dos distratores, sem comprimir nem resumir explicações por contagem de linhas.
- **Organização modular natural:**
  - Mantenha **um arquivo por seção** para o conteúdo teórico (`src/data/moduloXX/secaoX_Y.ts`) e **um arquivo por seção** para o bloco de fixação (`src/data/moduloXX/questoes/qX_Y.ts`).
  - Mantenha **um arquivo único para o simulado final** de cada módulo (`src/data/moduloXX/simuladoFinal.ts`), sem picotar arquivos artificialmente em partes (`p1`, `p2`, `p3`, `a`, `b`) apenas para reduzir contagem de linhas.
  - Importe o array exportado na respectiva seção (`practiceQuestions: questoes1_1`) e em `src/data/moduloXX.ts` (`finalExam: simuladoFinalModulo01`).
- **Componentização de UI:** mantenha boas práticas de componentização, responsabilidade única e arquivos enxutos exclusivamente nos componentes de interface (`src/components/`), hooks (`src/hooks/`) e serviços (`src/services/`).

### Modelo de Referência (`src/data/modulo01/questoes/q1_X.ts`)

```ts
import type { CesgranrioQuestion } from '../../../types/course';

export const questoes1_3: CesgranrioQuestion[] = [
  {
    id: 'm1-s3-q1',
    topicTag: 'Topologia Física vs Lógica',
    sectionId: 'mod1-sec3',
    difficulty: 'Média',
    statement:
      'Durante a auditoria de uma filial, o analista de infraestrutura precisa mapear os endereços IP das interfaces e as VLANs atribuídas a cada enlace.\n\nTodas as afirmações sobre esse mapeamento estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Documenta o endereçamento lógico atribuído às interfaces dos roteadores.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta sobre topologia lógica; o enunciado solicita a exceção.',
      },
      {
        letter: 'B',
        text: 'Representa a localização exata dos racks e o trajeto físico dos cabos.',
      },
      // ... completar C, D e E com paralelismo e errorExplanation + distractorTechnique
    ],
    correctLetter: 'B',
    justification:
      'A localização de racks e o trajeto dos cabos pertencem à topologia física, sendo portanto a única alternativa incorreta (exceção).',
  },
];
```

---

## 7. Checklist Pré-Entrega

Antes de finalizar qualquer lote de questões:
1. Conferir que não há "paredões de texto": contexto, itens enumerados (um por linha com `\n`) e comando final devem estar separados por `\n\n`.
2. Conferir que todas as questões possuem exatamente 5 opções (`A`–`E`) com paralelismo visual e gramatical.
3. Conferir que todas as 4 opções incorretas de cada questão possuem `distractorTechnique` válido e `errorExplanation` preciso.
4. Verificar distribuição do gabarito (sem mais de 2 letras iguais consecutivas) e proporção 30% / 50% / 20% no simulado final.
5. Verificar a qualidade técnica, clareza e completude das justificativas e análises de distratores, garantindo organização modular natural em `src/data/` (um arquivo por seção e um arquivo único por simulado final, sem fragmentação artificial).
6. Executar `npx tsc --noEmit` e `npm run build` confirmando saída `0`.
