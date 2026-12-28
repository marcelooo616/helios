import type { CesgranrioQuestion } from '../../types/course';

export const simulado17: CesgranrioQuestion[] = [
  {
    id: 'sim17_1',
    topicTag: 'Dispositivos, Topologia, Endereçamento e Redundância em Redes Pequenas',
    sectionId: 'mod17-sec1',
    difficulty: 'Fácil',
    statement:
      'Uma pequena agência de engenharia opera com 25 estações de trabalho, um roteador de borda conectado a um link DSL e um switch gerenciável administrado por um único técnico contratado.\n\nAo documentar o plano de endereçamento IP dessa rede pequena, todas as categorias abaixo devem receber endereços IP planejados, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'dispositivos finais com fio e sem fio utilizados pelos colaboradores.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Estações cabeadas e dispositivos sem fio fazem parte obrigatória do plano de endereçamento IP da rede.',
      },
      {
        letter: 'B',
        text: 'servidores internos de arquivos e aplicações com endereços fixos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Servidores exigem endereços IP estáticos cuidadosamente documentados para garantir acesso constante.',
      },
      {
        letter: 'C',
        text: 'periféricos conectados à rede, como impressoras e câmeras de segurança.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Periféricos de rede como impressoras e câmeras IP devem constar no esquema de endereçamento.',
      },
      {
        letter: 'D',
        text: 'cabos de par trançado UTP e patch panels passivos instalados no rack.',
      },
      {
        letter: 'E',
        text: 'dispositivos intermediários de gerenciamento, como switches e access points.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Switches gerenciáveis e access points recebem endereços IP de gerenciamento e devem ser documentados.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Cabos UTP e patch panels são componentes puramente passivos de Camada 1 e não recebem endereços IP. Todos os dispositivos finais, servidores, periféricos de rede e equipamentos intermediários gerenciáveis devem integrar o esquema de endereçamento.',
  },
  {
    id: 'sim17_2',
    topicTag: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
    sectionId: 'mod17-sec2',
    difficulty: 'Fácil',
    statement:
      'Um analista está explicando à equipe de suporte a diferença entre os protocolos responsáveis por atribuir configurações IP automaticamente aos hosts e aqueles encarregados de traduzir nomes amigáveis em endereços numéricos.\n\nOs protocolos que executam, respectivamente, a atribuição automática de IP e a resolução de nomes de domínio são:',
    options: [
      {
        letter: 'A',
        text: 'SMTP e IMAP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'SMTP e IMAP atuam no envio e na recuperação de correio eletrônico, não em atribuição de IP ou resolução de nomes.',
      },
      {
        letter: 'B',
        text: 'DNS e DHCP.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Apresenta os dois protocolos corretos, porém com a ordem invertida em relação ao que o enunciado pede.',
      },
      {
        letter: 'C',
        text: 'FTP e SFTP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'FTP e SFTP são protocolos destinados à transferência de arquivos entre cliente e servidor.',
      },
      {
        letter: 'D',
        text: 'RTP e RTCP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'RTP e RTCP oferecem suporte ao transporte e ao controle de tráfego multimídia em tempo real.',
      },
      {
        letter: 'E',
        text: 'DHCP e DNS.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O DHCP (Dynamic Host Configuration Protocol) automatiza a atribuição de endereços IP, máscara, gateway e DNS aos clientes, enquanto o DNS (Domain Name Service) resolve nomes de domínio como www.cisco.com para seus respectivos endereços IP.',
  },
  {
    id: 'sim17_3',
    topicTag: 'Escalabilidade para Redes Maiores e Análise de Protocolos',
    sectionId: 'mod17-sec3',
    difficulty: 'Média',
    statement:
      'O gestor de TI de uma empresa em rápido crescimento percebeu que a rede interna está operando próxima ao limite de capacidade e solicitou um levantamento técnico para embasar a compra de novos switches no próximo ano fiscal.\n\nCom relação à documentação e ao planejamento de escalabilidade dessa rede, é **INCORRETO** afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'a análise de tráfego deve ocorrer somente fora do expediente para não alterar os dados.',
      },
      {
        letter: 'B',
        text: 'o inventário de dispositivos lista os equipamentos que compõem a infraestrutura atual.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmação está correta: o inventário atualizado é um dos quatro pilares obrigatórios para escalonar a rede.',
      },
      {
        letter: 'C',
        text: 'a documentação deve abranger tanto a topologia física quanto a topologia lógica da rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A afirmação está correta: documentar topologia física e lógica orienta expansões e acelera o troubleshooting.',
      },
      {
        letter: 'D',
        text: 'o orçamento anual de TI precisa prever a aquisição de novos equipamentos no ano fiscal.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A afirmação está correta: o orçamento de TI viabiliza o crescimento planejado antes da saturação total.',
      },
      {
        letter: 'E',
        text: 'os requisitos de protocolos, aplicativos e serviços consumidos devem ser documentados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A afirmação está correta: mapear protocolos e aplicativos ativos é indispensável na análise de tráfego.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A captura e a análise de tráfego devem ser realizadas durante os horários de pico (horário comercial) e em diferentes segmentos da rede, para identificar gargalos reais; capturar fora do expediente mascara a demanda efetiva.',
  },
  {
    id: 'sim17_4',
    topicTag: 'Verificação de Conectividade com Ping e Traceroute',
    sectionId: 'mod17-sec4',
    difficulty: 'Média',
    statement:
      'Durante um diagnóstico de perda de acesso a uma filial remota, o analista executou o comando ping 172.20.50.10 a partir do roteador principal Cisco e recebeu a saída UUUUU.\n\nA interpretação técnica mais precisa para o retorno UUUUU no Cisco IOS é que:',
    options: [
      {
        letter: 'A',
        text: 'os cinco pacotes foram entregues e respondidos com sucesso em baixa latência.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O recebimento bem-sucedido de Echo Reply no Cisco IOS é representado por exclamações (!), e não pela letra U.',
      },
      {
        letter: 'B',
        text: 'os cinco pacotes expiraram por timeout sem retorno de nenhum roteador do caminho.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O tempo limite esgotado sem resposta é representado por pontos (.), e não pela letra U.',
      },
      {
        letter: 'C',
        text: 'um roteador no caminho retornou ICMP tipo 3 indicando destino inacessível.',
      },
      {
        letter: 'D',
        text: 'a interface local do roteador está operando em modo half-duplex com colisões.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Erros de duplex são verificados em show interfaces; o indicador U do ping refere-se a mensagem ICMP tipo 3.',
      },
      {
        letter: 'E',
        text: 'o roteador enviou datagramas UDP em vez de ICMP por estar em modo estendido.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O comando ping usa ICMP tanto no modo padrão quanto no estendido; o uso de UDP ocorre no comando traceroute.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No Cisco IOS, cada letra U indica o recebimento de uma mensagem ICMP Tipo 3 (Destination Unreachable), sinalizando que um roteador ao longo do caminho não possui rota para a rede de destino ou que o destino reportou inacessibilidade.',
  },
  {
    id: 'sim17_5',
    topicTag: 'Comandos de Verificação em Hosts e no Cisco IOS',
    sectionId: 'mod17-sec5',
    difficulty: 'Fácil',
    statement:
      'Um analista de suporte precisa verificar em uma estação Windows o endereço físico (MAC) da placa de rede, os endereços dos servidores DNS atribuídos e o endereço do servidor DHCP responsável pela concessão atual.\n\nO comando do Windows que exibe todas essas informações detalhadas é:',
    options: [
      {
        letter: 'A',
        text: 'arp -a (tabela ARP local)',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando arp -a exibe apenas a tabela local de mapeamento entre endereços IPv4 e MAC de hosts vizinhos.',
      },
      {
        letter: 'B',
        text: 'ipconfig /all',
      },
      {
        letter: 'C',
        text: 'tracert -d (rota sem DNS)',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando tracert rastreia os saltos de Camada 3 até um destino remoto, sem listar parâmetros DHCP/DNS locais.',
      },
      {
        letter: 'D',
        text: 'ipconfig /flushdns',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O parâmetro /flushdns apenas limpa o cache DNS local, não exibindo MAC, servidores DNS nem dados da concessão DHCP.',
      },
      {
        letter: 'E',
        text: 'nslookup (consulta DNS)',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando nslookup realiza consultas de resolução de nomes DNS, mas não exibe endereço MAC nem dados da concessão DHCP.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No Windows, o comando ipconfig /all fornece a configuração completa de cada adaptador de rede, incluindo endereço físico (MAC), IPv4, máscara, gateway padrão, servidores DNS, servidor DHCP e tempos de concessão.',
  },
  {
    id: 'sim17_6',
    topicTag: 'Metodologia de Troubleshooting, Debug e Falhas Comuns',
    sectionId: 'mod17-sec6',
    difficulty: 'Difícil',
    statement:
      'Um colaborador recém-transferido para uma estação configurada manualmente relata que consegue imprimir normalmente na impressora da própria sala e acessar o servidor local de arquivos (192.168.10.15), mas não consegue acessar nenhum site externo nem o ERP da matriz (10.50.0.20).\n\nConsiderando o diagnóstico estruturado de Camada 3, a causa raiz mais provável e o teste imediato de confirmação são:',
    options: [
      {
        letter: 'A',
        text: 'falha de servidor DNS; confirmar executando show cdp neighbors no switch local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Se fosse apenas DNS, o acesso por IP ao ERP da matriz (10.50.0.20) funcionaria; além disso, CDP não testa DNS.',
      },
      {
        letter: 'B',
        text: 'cabo Ethernet rompido; confirmar trocando o patch cord da estação de trabalho.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O acesso normal à impressora e ao servidor 192.168.10.15 comprova que a camada física e a LAN local funcionam.',
      },
      {
        letter: 'C',
        text: 'incompatibilidade de duplex; confirmar habilitando debug all no roteador de borda.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Duplex mismatch degradaria também a LAN local, e debug all nunca deve ser usado em produção pelo risco de travar a CPU.',
      },
      {
        letter: 'D',
        text: 'gateway padrão ausente ou incorreto; confirmar com ipconfig ou route print no host.',
      },
      {
        letter: 'E',
        text: 'endereço MAC duplicado no roteador; confirmar executando show version na estação.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'show version é um comando de dispositivos Cisco IOS, não de estações Windows, e MAC duplicado não é a causa típica desse sintoma.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Quando um host alcança perfeitamente destinos na mesma rede local (impressora e 192.168.10.15), mas falha ao tentar alcançar qualquer rede remota (internet e 10.50.0.20), o sintoma clássico é gateway padrão ausente ou configurado com IP incorreto, verificado via ipconfig ou route print.',
  },
  {
    id: 'sim17_7',
    topicTag: 'Dispositivos, Topologia, Endereçamento e Redundância em Redes Pequenas',
    sectionId: 'mod17-sec1',
    difficulty: 'Média',
    statement:
      'A diretoria de uma pequena indústria exige que o projeto da nova rede interna considere o aumento de 100% no número de usuários previsto para dois anos, evitando a substituição precoce dos switches de acesso.\n\nQual critério de seleção de dispositivos está diretamente associado à capacidade de acomodar esse crescimento futuro?',
    options: [
      {
        letter: 'A',
        text: 'Redução do número de portas disponíveis para economizar energia no rack.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Reduzir a quantidade de portas impede o crescimento orgânico da rede, indo na contramão da escalabilidade.',
      },
      {
        letter: 'B',
        text: 'Uso exclusivo de endereços IP estáticos em todos os smartphones dos visitantes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Atribuir IPs estáticos a dispositivos móveis de visitantes gera sobrecarga administrativa e não amplia a capacidade de hardware.',
      },
      {
        letter: 'C',
        text: 'Adoção de um único link WAN sem redundância para simplificar o roteamento.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Manter um único enlace WAN cria um ponto único de falha e não trata a expansibilidade dos switches de acesso.',
      },
      {
        letter: 'D',
        text: 'Escolha de switches não gerenciáveis sem suporte a recursos de sistema operacional.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Equipamentos sem recursos gerenciáveis limitam a segmentação por VLANs, QoS e controle de crescimento futuro.',
      },
      {
        letter: 'E',
        text: 'Expansibilidade, considerando densidade de portas livres e modularidade do equipamento.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A expansibilidade — avaliada pela quantidade de portas livres, suporte a módulos adicionais e capacidade de escalonamento — é o critério de seleção que permite à rede pequena crescer sem exigir descarte imediato do hardware.',
  },
  {
    id: 'sim17_8',
    topicTag: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
    sectionId: 'mod17-sec2',
    difficulty: 'Média',
    statement:
      'Considere as afirmações abaixo sobre o funcionamento de aplicações, serviços e protocolos de rede em um ambiente corporativo de pequeno porte:\n\nI — Um único servidor pode hospedar simultaneamente serviços distintos, como e-mail, FTP e SSH.\nII — Protocolos de rede definem tipos de mensagens, sintaxe, significado dos campos e interação com a camada adjacente.\nIII — Serviços da camada de aplicação permitem que programas sem consciência direta da rede preparem dados para transferência.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Desconsidera as afirmações II e III, que também descrevem corretamente protocolos e serviços da camada de aplicação.',
      },
      {
        letter: 'B',
        text: 'I, II e III.',
      },
      {
        letter: 'C',
        text: 'I e II, apenas.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Omite a afirmação III, que define com precisão o papel dos serviços da camada de aplicação.',
      },
      {
        letter: 'D',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Exclui indevidamente a afirmação I, pois um mesmo servidor físico pode executar múltiplos daemons/serviços de rede.',
      },
      {
        letter: 'E',
        text: 'III, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Descarta incorretamente as afirmações I e II, ambas plenamente verdadeiras segundo a arquitetura de redes.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Todas as três afirmações são corretas: um mesmo servidor pode fornecer vários serviços (I), protocolos especificam sintaxe, tipos de mensagens, campos e interação entre camadas (II), e serviços da camada de aplicação fazem a interface de programas que não reconhecem diretamente a rede (III).',
  },
  {
    id: 'sim17_9',
    topicTag: 'Escalabilidade para Redes Maiores e Análise de Protocolos',
    sectionId: 'mod17-sec3',
    difficulty: 'Fácil',
    statement:
      'À medida que uma rede pequena cresce em número de servidores, enlaces e usuários, registrar manualmente saídas de ping em arquivos de texto torna-se trabalhoso para acompanhar a saúde contínua do ambiente.\n\nUm exemplo clássico de software dedicado utilizado para monitoramento contínuo e coleta automatizada de informações de rede em ambientes maiores é o:',
    options: [
      {
        letter: 'A',
        text: 'Nagios.',
      },
      {
        letter: 'B',
        text: 'Telnet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Telnet é um protocolo de acesso remoto em texto claro à linha de comando, não uma plataforma de monitoramento contínuo.',
      },
      {
        letter: 'C',
        text: 'DHCPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'DHCP é o protocolo responsável pela distribuição automática de endereços IP aos hosts da rede.',
      },
      {
        letter: 'D',
        text: 'ICMPv4.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'ICMP é o protocolo de mensagens de diagnóstico de Camada 3 usado por ping e traceroute, não um software de monitoramento.',
      },
      {
        letter: 'E',
        text: 'SMTP/S.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'SMTP é o protocolo da camada de aplicação voltado ao envio de mensagens de correio eletrônico.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Quando a rede cresce e a gestão de tráfego e disponibilidade fica mais complexa, o administrador evolui do registro manual em arquivos de texto para plataformas especializadas de monitoramento contínuo, como o Nagios.',
  },
  {
    id: 'sim17_10',
    topicTag: 'Verificação de Conectividade com Ping e Traceroute',
    sectionId: 'mod17-sec4',
    difficulty: 'Difícil',
    statement:
      'Um roteador Cisco R1 possui a interface LAN GigabitEthernet0/0/0 (192.168.10.1/24) e a interface WAN Serial0/1/0 (209.165.200.225/30). Ao executar ping 10.20.0.10 diretamente na CLI de R1, o teste funciona, mas os hosts da LAN 192.168.10.0/24 não conseguem alcançar 10.20.0.10.\n\nPara simular na CLI de R1 o tráfego originado pela sub-rede LAN e testar se há rota de retorno para 192.168.10.0/24 no destino, o administrador deve utilizar:',
    options: [
      {
        letter: 'A',
        text: 'o comando tracert 10.20.0.10, pois o Cisco IOS exige sintaxe do Windows para alterar a origem.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'No Cisco IOS o comando é traceroute (não tracert), e o teste solicitado de origem customizada é feito via ping estendido.',
      },
      {
        letter: 'B',
        text: 'o comando ping 10.20.0.10 padrão, que automaticamente envia pacotes usando todas as interfaces.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O ping padrão no IOS utiliza como origem o IP da interface de saída mais próxima do destino (neste caso, a WAN).',
      },
      {
        letter: 'C',
        text: 'o ping estendido no modo privilegiado, especificando GigabitEthernet0/0/0 ou 192.168.10.1 como origem.',
      },
      {
        letter: 'D',
        text: 'o comando show arp no roteador R1, que testa automaticamente o roteamento de retorno na matriz.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando show arp inspeciona apenas mapeamentos locais de Camada 2, sem testar roteamento fim a fim.',
      },
      {
        letter: 'E',
        text: 'o comando ipconfig /all em R1 para renovar o gateway padrão da interface Serial0/1/0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando ipconfig /all pertence a hosts Windows, não existindo na CLI do Cisco IOS.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Por padrão, o ping no Cisco IOS usa como IP de origem a interface de saída (WAN). Para verificar se o destino possui rota de retorno para a LAN, usa-se o ping estendido no modo privilegiado definindo a interface ou o endereço IP da LAN (192.168.10.1) como origem.',
  },
  {
    id: 'sim17_11',
    topicTag: 'Comandos de Verificação em Hosts e no Cisco IOS',
    sectionId: 'mod17-sec5',
    difficulty: 'Média',
    statement:
      'Ao executar o comando show ip interface brief em um roteador Cisco recém-instalado, o administrador encontra a seguinte linha para a interface conectada à rede local:\n\nGigabitEthernet0/0/0   192.168.10.1   YES manual   administratively down   down\n\nEsse estado indica que o administrador precisa acessar o modo de configuração da interface e executar:',
    options: [
      {
        letter: 'A',
        text: 'undebug all',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando undebug all desativa depurações ativas na CLI, não habilita interfaces desligadas.',
      },
      {
        letter: 'B',
        text: 'terminal monitor',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando terminal monitor redireciona mensagens de log e debug para sessões VTY, sem alterar o estado da interface.',
      },
      {
        letter: 'C',
        text: 'show running-config',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando show running-config apenas exibe a configuração em RAM, sem modificar o estado operacional da porta.',
      },
      {
        letter: 'D',
        text: 'duplex half',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Alterar o modo de duplex não ativa uma interface que permanece administrativamente desligada.',
      },
      {
        letter: 'E',
        text: 'no shutdown',
      },
    ],
    correctLetter: 'E',
    justification:
      'Na saída de show ip interface brief, o status "administratively down" indica que a interface está desabilitada por configuração (padrão de fábrica em roteadores Cisco), exigindo o comando no shutdown no modo de configuração da interface.',
  },
  {
    id: 'sim17_12',
    topicTag: 'Metodologia de Troubleshooting, Debug e Falhas Comuns',
    sectionId: 'mod17-sec6',
    difficulty: 'Média',
    statement:
      'Um analista de infraestrutura recebeu um chamado de indisponibilidade de um aplicativo web interno e decidiu iniciar os testes diretamente na Camada 3 executando um ping para o servidor; como o ping respondeu normalmente, ele passou a investigar as camadas superiores (transporte e aplicação).\n\nA abordagem de solução de problemas aplicada nesse cenário é conhecida como:',
    options: [
      {
        letter: 'A',
        text: 'Divide-and-Conquer (dividir para conquistar).',
      },
      {
        letter: 'B',
        text: 'Bottom-Up (da camada física até a aplicação).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A abordagem Bottom-Up inicia obrigatoriamente na Camada 1 (física) e sobe sequencialmente até a Camada 7.',
      },
      {
        letter: 'C',
        text: 'Top-Down (da camada de aplicação até a física).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A abordagem Top-Down inicia na Camada 7 (aplicação) e desce em direção à Camada 1.',
      },
      {
        letter: 'D',
        text: 'Substituição de componentes sem diagnóstico.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A substituição às cegas troca peças sem diagnóstico metódico por camadas do modelo OSI.',
      },
      {
        letter: 'E',
        text: 'Análise exclusiva de linha de base histórica.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A linha de base apoia comparações históricas de desempenho, mas o método descrito de testar a camada intermediária é o Divide-and-Conquer.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na abordagem Divide-and-Conquer (dividir para conquistar), o técnico inicia a investigação em uma camada intermediária — geralmente a Camada 3 via ping — e, conforme o resultado, elimina metade da pilha OSI, subindo para camadas superiores em caso de sucesso ou descendo em caso de falha.',
  },
  {
    id: 'sim17_13',
    topicTag: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
    sectionId: 'mod17-sec2',
    difficulty: 'Fácil',
    statement:
      'Uma empresa decidiu implantar videoconferência e telefonia sobre sua rede local e precisa garantir que os pacotes de mídia em tempo real recebam transporte adequado e monitoramento contínuo de estatísticas de qualidade.\n\nOs dois protocolos especificamente associados ao suporte de aplicações em tempo real mencionados na arquitetura de redes são:',
    options: [
      {
        letter: 'A',
        text: 'HTTP e HTTPS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'HTTP e HTTPS destinam-se à transferência de páginas e recursos web, não ao transporte de mídia em tempo real.',
      },
      {
        letter: 'B',
        text: 'Telnet e SSH.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Telnet e SSH são protocolos de acesso remoto à linha de comando de dispositivos e servidores.',
      },
      {
        letter: 'C',
        text: 'SMTP e FTP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'SMTP atua no envio de e-mails e FTP na transferência de arquivos, ambos tolerantes a atraso.',
      },
      {
        letter: 'D',
        text: 'RTP e RTCP.',
      },
      {
        letter: 'E',
        text: 'DNS e ARP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'DNS resolve nomes de domínio em IPs e ARP resolve IPv4 em endereços MAC na rede local.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O RTP (Real-Time Transport Protocol) realiza o transporte de áudio e vídeo em tempo real, enquanto o RTCP (Real-Time Transport Control Protocol) fornece controle e estatísticas de qualidade da sessão multimídia.',
  },
  {
    id: 'sim17_14',
    topicTag: 'Comandos de Verificação em Hosts e no Cisco IOS',
    sectionId: 'mod17-sec5',
    difficulty: 'Difícil',
    statement:
      'Durante uma auditoria remota via SSH em um roteador de borda Cisco, o analista precisa descobrir o endereço IP de gerenciamento de um switch Cisco diretamente conectado à porta GigabitEthernet0/0/0, sem ter acesso prévio à documentação da filial.\n\nQual comando do Cisco IOS fornece diretamente o endereço IP de gerenciamento do dispositivo vizinho descoberto na Camada 2?',
    options: [
      {
        letter: 'A',
        text: 'show cdp neighbors (resumo)',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O comando show cdp neighbors lista nome, porta local, plataforma e porta remota, mas omite o endereço IP do vizinho.',
      },
      {
        letter: 'B',
        text: 'show cdp neighbors detail',
      },
      {
        letter: 'C',
        text: 'show ip interface brief',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Exibe apenas os endereços IP configurados nas interfaces do próprio roteador local, e não os dos vizinhos.',
      },
      {
        letter: 'D',
        text: 'show interfaces summary',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Mostra estatísticas resumidas de tráfego das interfaces locais, sem descobrir o IP de gerenciamento de vizinhos.',
      },
      {
        letter: 'E',
        text: 'show running-config all',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Exibe apenas a configuração armazenada na RAM do roteador local, que não contém o IP de gerenciamento do switch vizinho.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Enquanto show cdp neighbors apresenta apenas o resumo (Device ID, porta local, capacidade, plataforma e porta remota), o comando show cdp neighbors detail acrescenta informações detalhadas do vizinho Cisco, incluindo seu endereço IP de gerenciamento e versão de IOS.',
  },
  {
    id: 'sim17_15',
    topicTag: 'Verificação de Conectividade com Ping e Traceroute',
    sectionId: 'mod17-sec4',
    difficulty: 'Média',
    statement:
      'Ao executar um teste de ping no Cisco IOS contra um host recém-ligado na rede local, o técnico observou a sequência abaixo:\n\n.!!!!\nSuccess rate is 80 percent (4/5)\n\nEm seguida, repetiu imediatamente o mesmo comando ping e obteve !!!!! (100% de sucesso). A explicação técnica mais adequada para a perda isolada do primeiro pacote é:',
    options: [
      {
        letter: 'A',
        text: 'a porta do switch estava administrativamente desligada e ligou sozinha no segundo pacote.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Interfaces administrativamente desligadas não retornam automaticamente sem a intervenção manual com no shutdown.',
      },
      {
        letter: 'B',
        text: 'o protocolo DNS levou 4 segundos para traduzir o endereço IPv4 digitado pelo técnico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Quando o ping é executado contra um endereço IPv4 direto, não há consulta ao servidor DNS.',
      },
      {
        letter: 'C',
        text: 'o primeiro pacote expirou enquanto ocorria a resolução ARP do endereço MAC de destino.',
      },
      {
        letter: 'D',
        text: 'o comando ping no Cisco IOS descarta propositalmente o primeiro pacote em qualquer execução.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O Cisco IOS não descarta o primeiro pacote por projeto; quando a entrada já está no cache ARP, todos os 5 pacotes obtêm sucesso.',
      },
      {
        letter: 'E',
        text: 'houve incompatibilidade de duplex permanente entre o roteador e o switch da rede local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Uma incompatibilidade de duplex permanente causaria perdas contínuas e erros de CRC recorrentes, e não 100% de sucesso na repetição imediata.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A sequência .!!!! seguida por !!!!! em redes locais ocorre classicamente porque o primeiro pacote ICMP excede o timeout durante a troca de mensagens ARP (Address Resolution Protocol) para descobrir o endereço MAC do destino; uma vez armazenado no cache ARP, os pacotes seguintes passam com 100% de sucesso.',
  },
];
