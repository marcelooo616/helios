import type { LessonSection } from '../../types/course';
import { questoes17_5 } from './questoes/q17_5';

export const secao17_5: LessonSection = {
  id: 'mod17-sec5',
  numero: '17.5',
  titulo: 'Comandos de Verificação em Hosts e no Cisco IOS',
  tempoLeituraMin: 8,
  palavrasChave: [
    'ipconfig',
    'arp -a',
    'nslookup',
    'show ip interface brief',
    'show interfaces',
    'show running-config',
    'show cdp neighbors',
    'show arp',
    'show version',
    'show ip route',
  ],
  resumoCurto:
    'Comandos essenciais de diagnóstico em hosts (ipconfig, arp, nslookup) e os principais comandos show do Cisco IOS para auditar interfaces, vizinhos CDP, tabela ARP e hardware.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Após testar a conectividade com ping e traceroute, o analista precisa inspecionar o estado interno dos hosts e dos dispositivos intermediários (switches e roteadores). Conhecer exatamente qual comando exibe cada informação economiza minutos preciosos durante um incidente crítico.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comandos Essenciais em Hosts (Windows)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'ipconfig / ipconfig /all',
          texto:
            'O ipconfig mostra endereço IPv4, máscara de sub-rede e gateway padrão. A opção /all acrescenta endereço físico (MAC), servidores DNS configurados, servidor DHCP e tempo de concessão (lease).',
        },
        {
          rotulo: 'arp -a',
          texto:
            'Exibe o cache ARP local do host, listando os mapeamentos conhecidos entre endereços IPv4 e endereços MAC na rede local.',
        },
        {
          rotulo: 'nslookup',
          texto:
            'Consulta diretamente o servidor DNS configurado para verificar se nomes de domínio (ex.: www.cisco.com) estão sendo resolvidos corretamente para endereços IP.',
        },
        {
          rotulo: 'route print / netstat',
          texto:
            'O route print mostra a tabela de roteamento local do host (incluindo a rota padrão 0.0.0.0); o netstat exibe conexões TCP/UDP ativas e portas em escuta.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Comandos show no Cisco IOS',
    },
    {
      tipo: 'tabela',
      legenda: 'Guia rápido dos comandos show indispensáveis no CCNA e em provas de infraestrutura',
      cabecalhos: ['Comando Cisco IOS', 'O que Exibe', 'Uso Principal no Diagnóstico'],
      linhas: [
        [
          'show ip interface brief',
          'Resumo tabular: interface, IPv4, Status (Camada 1) e Protocol (Camada 2)',
          'Triagem rápida de portas ativas, IPs errados ou portas administrativamente desligadas',
        ],
        [
          'show interfaces',
          'Estatísticas detalhadas de Camadas 1 e 2: banda, velocidade, duplex, CRC, colisões',
          'Detectar duplex mismatch, cabos defeituosos, erros de entrada/saída e saturação',
        ],
        [
          'show running-config',
          'Configuração atualmente ativa na memória RAM do dispositivo',
          'Auditar IPs, ACLs, senhas, rotas estáticas e parâmetros efetivamente aplicados',
        ],
        [
          'show cdp neighbors [detail]',
          'Dispositivos Cisco vizinhos diretamente conectados na Camada 2 (nome, porta, modelo; IP no detail)',
          'Mapear topologia física sem documentação e confirmar cabos/portas ligados',
        ],
        [
          'show arp (ou show ip arp)',
          'Tabela ARP do roteador/switch mapeando endereços IPv4 para endereços MAC',
          'Validar resolução de Camada 2 para hosts locais e detectar conflitos de IP',
        ],
        [
          'show version',
          'Versão da imagem IOS, uptime, memórias (RAM/NVRAM/Flash), interfaces e registro de configuração',
          'Inventário de hardware/software, verificação de reinícios inesperados e planejamento de upgrade',
        ],
        [
          'show ip route',
          'Tabela de roteamento IPv4 com redes conectadas (C), locais (L), estáticas (S) e dinâmicas',
          'Confirmar se o roteador possui rota válida (ou rota padrão) para a rede de destino',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplos reais de saídas show ip interface brief e show cdp neighbors no Cisco IOS',
      linguagem: 'bash',
      codigo: `R1# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0/0   192.168.10.1    YES manual up                    up
GigabitEthernet0/0/1   209.165.200.225 YES manual up                    up
Serial0/1/0            unassigned      YES unset  administratively down down

R1# show cdp neighbors
Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone

Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID
S1-Acesso        Gig 0/0/0         154        S I         WS-C2960  Gig 0/1`,
      observacao:
        'Em show ip interface brief, "administratively down / down" indica interface desligada por configuração (falta o comando "no shutdown"). Em show cdp neighbors, "Local Intrfce" é a porta do dispositivo atual e "Port ID" é a porta do vizinho.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Quando você herda uma rede sem diagramas atualizados, a combinação de show cdp neighbors detail com show ip interface brief e show ip route permite reconstruir quase toda a topologia física e lógica remotamente via SSH sem precisar ir até o rack seguir cabos manualmente.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A banca Cesgranrio costuma contrastar show ip interface brief (visão resumida de IPs e status L1/L2) com show interfaces (erros de CRC, colisões e duplex) e cobrar o detalhe do CDP: show cdp neighbors só enxerga dispositivos Cisco diretamente conectados na Camada 2, e somente a opção detail exibe o endereço IP de gerenciamento do vizinho.',
    },
  ],
  practiceQuestions: questoes17_5,
};
