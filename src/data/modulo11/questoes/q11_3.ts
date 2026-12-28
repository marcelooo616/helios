import type { CesgranrioQuestion } from '../../../types/course';

export const questoes11_3: CesgranrioQuestion[] = [
  {
    id: 'q11_3_1',
    topicTag: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
    sectionId: 'mod11-sec3',
    difficulty: 'Fácil',
    statement:
      'Durante o inventário de ativos, um analista precisa separar quais endereços IPv4 internos pertencem aos blocos privados da RFC 1918.\n\nAssinale a alternativa que apresenta **EXCLUSIVAMENTE** endereços privados da RFC 1918.',
    options: [
      {
        letter: 'A',
        text: '10.0.5.12, 172.32.0.10 e 192.168.100.1.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O endereço 172.32.0.10 está fora do intervalo privado 172.16.0.0–172.31.255.255, sendo público.',
      },
      {
        letter: 'B',
        text: '10.255.0.1, 100.64.10.1 e 192.168.0.5.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '100.64.10.1 pertence ao bloco CGNAT (RFC 6598), que não integra a RFC 1918.',
      },
      {
        letter: 'C',
        text: '10.12.34.56, 172.15.255.1 e 192.168.50.2.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '172.15.255.1 fica imediatamente abaixo do início da faixa privada 172.16.0.0/12, sendo público.',
      },
      {
        letter: 'D',
        text: '169.254.1.10, 172.20.4.5 e 192.168.1.1.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          '169.254.1.10 pertence à faixa link-local/APIPA (RFC 3927), e não à RFC 1918.',
      },
      {
        letter: 'E',
        text: '10.200.1.9, 172.31.255.254 e 192.168.250.3.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Os três blocos privados da RFC 1918 são 10.0.0.0/8, 172.16.0.0/12 (de 172.16.0.0 a 172.31.255.255) e 192.168.0.0/16. Somente a opção com 10.200.1.9, 172.31.255.254 e 192.168.250.3 contém exclusivamente endereços privados.',
  },
  {
    id: 'q11_3_2',
    topicTag: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
    sectionId: 'mod11-sec3',
    difficulty: 'Média',
    statement:
      'Um assinante relata falha no redirecionamento de portas em seu roteador de borda, cuja interface WAN exibe o endereço 100.80.14.22.\n\nA faixa à qual esse endereço pertence e o registro regional responsável pela América Latina são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'APIPA (RFC 3927) e registro regional ARIN.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'APIPA utiliza 169.254.0.0/16 e ARIN atende a América do Norte, não a América Latina.',
      },
      {
        letter: 'B',
        text: 'TEST-NET (RFC 5737) e registro regional RIPE NCC.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'TEST-NET usa blocos /24 específicos (192.0.2.0, 198.51.100.0, 203.0.113.0) e RIPE NCC atende a Europa.',
      },
      {
        letter: 'C',
        text: 'CGNAT (RFC 6598) e registro regional LACNIC.',
      },
      {
        letter: 'D',
        text: 'Loopback (RFC 1122) e registro regional LACNIC.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o RIR (LACNIC), porém loopback corresponde ao bloco 127.0.0.0/8, e não 100.64.0.0/10.',
      },
      {
        letter: 'E',
        text: 'CGNAT (RFC 6598) e registro regional APNIC.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Identifica corretamente o bloco CGNAT, mas APNIC atende a região da Ásia-Pacífico e Oceania.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O endereço 100.80.14.22 pertence ao espaço compartilhado 100.64.0.0/10 (100.64.0.0 a 100.127.255.255) definido na RFC 6598 para Carrier-Grade NAT. A alocação de endereços IP na América Latina e Caribe cabe ao LACNIC (no Brasil, via NIC.br / Registro.br).',
  },
  {
    id: 'q11_3_3',
    topicTag: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
    sectionId: 'mod11-sec3',
    difficulty: 'Média',
    statement:
      'Após manutenção em um switch, estações perderam acesso à rede e exibiram IPs 169.254.112.45/16 com gateway padrão vazio.\n\nA causa mais provável e o significado de um teste bem-sucedido com ping 127.0.0.1 são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Conflito de rota estática e enlace WAN operacional.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Endereços 169.254.x.x indicam ausência de resposta DHCP, e ping loopback não testa enlaces externos.',
      },
      {
        letter: 'B',
        text: 'Falha ao contatar DHCP e pilha TCP/IP local íntegra.',
      },
      {
        letter: 'C',
        text: 'Saturação de tabela NAT e cabo de rede certificado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O protocolo APIPA ocorre localmente sem relação com NAT, e o loopback funciona mesmo sem cabo conectado.',
      },
      {
        letter: 'D',
        text: 'Erro de DNS primário e gateway padrão acessível.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Falhas de DNS não provocam atribuição de IP APIPA nem validam comunicação com o gateway.',
      },
      {
        letter: 'E',
        text: 'Bloqueio por ACL e placa de rede física defeituosa.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Um ping bem-sucedido para 127.0.0.1 confirma a integridade lógica da pilha TCP/IP, não falha física.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Quando um cliente não consegue obter IP de um servidor DHCP, o sistema operacional autoconfigura um endereço APIPA/link-local em 169.254.0.0/16 (RFC 3927). Já o ping para 127.0.0.1 (loopback) valida apenas a pilha TCP/IP local.',
  },
];
