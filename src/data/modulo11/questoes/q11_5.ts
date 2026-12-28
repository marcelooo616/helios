import type { CesgranrioQuestion } from '../../../types/course';

export const questoes11_5: CesgranrioQuestion[] = [
  {
    id: 'q11_5_1',
    topicTag: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
    sectionId: 'mod11-sec5',
    difficulty: 'Fácil',
    statement:
      'Uma empresa recebeu o bloco 192.168.88.0/24 e decidiu aplicar FLSM com prefixo /27 (máscara 255.255.255.224) para padronizar todas as suas pequenas filiais.\n\nA quantidade total de sub-redes criadas e o número de hosts úteis em cada uma delas são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '4 sub-redes com 62 hosts úteis em cada uma.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Esses valores correspondem ao prefixo /26 (2 bits emprestados e 6 bits de host), não ao /27.',
      },
      {
        letter: 'B',
        text: '8 sub-redes com 32 hosts úteis em cada uma.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta as 8 sub-redes, mas 32 é o total de endereços (sem subtrair rede e broadcast).',
      },
      {
        letter: 'C',
        text: '16 sub-redes com 14 hosts úteis em cada uma.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Corresponde ao prefixo /28 (4 bits emprestados e 4 bits de host), um bit além do solicitado.',
      },
      {
        letter: 'D',
        text: '6 sub-redes com 30 hosts úteis em cada uma.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Subtrai indevidamente 2 do total de sub-redes (2^3 - 2), regra que hoje se aplica apenas aos hosts.',
      },
      {
        letter: 'E',
        text: '8 sub-redes com 30 hosts úteis em cada uma.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Partindo de /24 para /27 emprestam-se s = 3 bits (2^3 = 8 sub-redes) e restam h = 5 bits para host (2^5 - 2 = 32 - 2 = 30 hosts úteis por sub-rede).',
  },
  {
    id: 'q11_5_2',
    topicTag: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
    sectionId: 'mod11-sec5',
    difficulty: 'Média',
    statement:
      'Um provedor regional possui o bloco 10.0.0.0/8 e precisa dividi-lo em pelo menos 500 sub-redes de tamanho fixo (FLSM) para atender seus novos clientes corporativos.\n\nO menor prefixo que atende ao requisito, o total de sub-redes obtidas e os bits restantes para host são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Prefixo /16, 256 sub-redes e 16 bits para host.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '256 sub-redes é insuficiente para atender à demanda mínima de 500 sub-redes.',
      },
      {
        letter: 'B',
        text: 'Prefixo /17, 512 sub-redes e 15 bits para host.',
      },
      {
        letter: 'C',
        text: 'Prefixo /18, 1.024 sub-redes e 12 bits para host.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Um prefixo /18 não é o menor suficiente e deixa 14 bits de host (32 - 18 = 14), não 12.',
      },
      {
        letter: 'D',
        text: 'Prefixo /17, 512 sub-redes e 17 bits para host.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca o número de bits de rede (17) pelo de host; restam 32 - 17 = 15 bits para host.',
      },
      {
        letter: 'E',
        text: 'Prefixo /17, 510 sub-redes e 15 bits para host.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta /17 e 15 bits de host, mas subtrai 2 indevidamente da contagem de sub-redes criadas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Para obter ao menos 500 sub-redes, precisa-se de 2^9 = 512 (s = 9 bits emprestados, pois 2^8 = 256 não atende). Logo, o prefixo é 8 + 9 = /17 (máscara 255.255.128.0) e restam h = 32 - 17 = 15 bits para host (32.766 hosts úteis).',
  },
  {
    id: 'q11_5_3',
    topicTag: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
    sectionId: 'mod11-sec5',
    difficulty: 'Difícil',
    statement:
      'Em uma planilha de auditoria de roteamento consta o endereço de host 172.19.205.73/21 atribuído a um servidor de arquivos interno.\n\nConsiderando a máscara /21 (255.255.248.0), o endereço de rede, o último host útil e o broadcast dessa sub-rede são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '172.19.200.0, 172.19.207.255 e 172.19.208.0.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Confunde o broadcast (207.255) com o último host e usa o início da próxima sub-rede (208.0) como broadcast.',
      },
      {
        letter: 'B',
        text: '172.19.204.0, 172.19.207.254 e 172.19.207.255.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Aplica salto 4 (/22) no lugar do salto 8 (/21); 204 não é múltiplo de 8.',
      },
      {
        letter: 'C',
        text: '172.19.192.0, 172.19.207.254 e 172.19.207.255.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Usa um salto de 16 (/20) na definição inicial da rede, misturando limites de prefixos diferentes.',
      },
      {
        letter: 'D',
        text: '172.19.200.0, 172.19.207.254 e 172.19.207.255.',
      },
      {
        letter: 'E',
        text: '172.19.200.0, 172.19.206.254 e 172.19.206.255.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Encerra o bloco um valor abaixo do limite real; como o salto é 8, vai de 200 até 207 (não 206).',
      },
    ],
    correctLetter: 'D',
    justification:
      'Para /21 (255.255.248.0), o salto no terceiro octeto é 256 - 248 = 8. O múltiplo de 8 imediatamente menor ou igual a 205 é 200 (25 × 8 = 200), e o próximo é 208. Logo: rede 172.19.200.0, primeiro host 172.19.200.1, último host 172.19.207.254 e broadcast 172.19.207.255.',
  },
];
