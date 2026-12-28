import type { CesgranrioQuestion } from '../../types/course';

export const simulado16: CesgranrioQuestion[] = [
  {
    id: 'sim16_1',
    topicTag: 'Ameaças, Vulnerabilidades e Segurança Física',
    sectionId: 'mod16-sec1',
    difficulty: 'Fácil',
    statement:
      'Após comprometer as credenciais de um servidor interno de uma empresa de logística, um invasor alterou intencionalmente os registros de faturamento e corrompeu tabelas de controle de estoque.\n\nEntre os quatro tipos principais de ameaças que podem surgir após o acesso indevido à rede, esse incidente exemplifica:',
    options: [
      {
        letter: 'A',
        text: 'Interrupção de serviço por saturação física dos enlaces ópticos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Interrupção de serviço (DoS) visa indisponibilizar o acesso ao sistema, não adulterar registros armazenados.',
      },
      {
        letter: 'B',
        text: 'Roubo de identidade para criação de contas bancárias em nome de terceiros.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Roubo de identidade envolve uso indevido de dados pessoais para se passar por outra pessoa.',
      },
      {
        letter: 'C',
        text: 'Perda e manipulação de dados, afetando a integridade das informações.',
      },
      {
        letter: 'D',
        text: 'Ameaça ambiental causada por falha no sistema de climatização do rack.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ameaças ambientais decorrem de temperatura ou umidade física, sem relação com alteração deliberada de registros.',
      },
      {
        letter: 'E',
        text: 'Vulnerabilidade de hardware decorrente de rompimento de cabeamento.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Danos físicos a cabos pertencem às ameaças de hardware, não à manipulação lógica de banco de dados.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A alteração indevida ou destruição deliberada de registros armazenados corresponde diretamente à ameaça de perda e manipulação de dados, comprometendo a integridade dos sistemas.',
  },
  {
    id: 'sim16_2',
    topicTag: 'Malware e Tipos de Ataques à Rede',
    sectionId: 'mod16-sec2',
    difficulty: 'Média',
    statement:
      'Um colaborador recebeu por e-mail um suposto boleto bancário em anexo executável e clicou no arquivo acreditando tratar-se de uma ferramenta legítima da área financeira. A partir dessa execução, o código abriu uma porta oculta para acesso remoto do invasor.\n\nO tipo de malware caracterizado por disfarçar-se de programa legítimo e espalhar-se por interação do usuário é:',
    options: [
      {
        letter: 'A',
        text: 'Cavalo de Troia, que simula utilidade legítima e depende da ação do usuário.',
      },
      {
        letter: 'B',
        text: 'Worm de rede, que se autorreplica pela LAN sem qualquer intervenção humana.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Worms são softwares independentes que se propagam automaticamente explorando falhas, sem depender de clique do usuário.',
      },
      {
        letter: 'C',
        text: 'Ataque de reconhecimento, que utiliza consultas whois para mapear blocos IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Reconhecimento é uma fase de mapeamento de alvos na rede, e não um malware executado via anexo de e-mail.',
      },
      {
        letter: 'D',
        text: 'Negação de serviço, que exaure a largura de banda de links corporativos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'DoS busca derrubar a disponibilidade de serviços, não instalar código disfarçado para acesso oculto.',
      },
      {
        letter: 'E',
        text: 'Inspeção de pacotes com estado, que monitora sessões iniciadas na intranet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Stateful Packet Inspection (SPI) é um mecanismo defensivo de firewall, não um software malicioso.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Cavalos de Troia (Trojans) aparentam ser softwares legítimos para enganar a vítima e dependem da interação do usuário — como clicar em anexos de e-mail ou baixar e executar arquivos — para entrar em ação.',
  },
  {
    id: 'sim16_3',
    topicTag: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
    sectionId: 'mod16-sec3',
    difficulty: 'Fácil',
    statement:
      'Para explicar o funcionamento da arquitetura AAA à diretoria de uma empresa, um arquiteto de redes utilizou a analogia clássica de um cartão de crédito corporativo entregue a um funcionário.\n\nNessa analogia, o registro detalhado na fatura indicando quanto foi gasto, em quais estabelecimentos e em que horários equivale ao pilar de:',
    options: [
      {
        letter: 'A',
        text: 'Autenticação, que apenas valida a assinatura física do portador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A autenticação corresponde à identificação de quem é o titular autorizado a usar o cartão, não ao registro de gastos.',
      },
      {
        letter: 'B',
        text: 'Autorização, que determina o limite máximo disponível no cartão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A autorização equivale ao limite de crédito e ao que o usuário pode fazer, não ao histórico de consumo.',
      },
      {
        letter: 'C',
        text: 'Criptografia, que oculta o número impresso na face do cartão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Criptografia não integra os três pilares nomeados na sigla AAA.',
      },
      {
        letter: 'D',
        text: 'Disponibilidade, que assegura o funcionamento contínuo das maquininhas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Disponibilidade é um princípio geral da tríade CIA, não o terceiro pilar do framework AAA.',
      },
      {
        letter: 'E',
        text: 'Contabilidade (Accounting), que registra o uso e as ações executadas.',
      },
    ],
    correctLetter: 'E',
    justification:
      'No framework AAA, o pilar de Contabilidade (Accounting) corresponde ao registro de auditoria das atividades realizadas — como tempo conectado, banda consumida, portas e comandos executados — tal como a fatura detalha os gastos do cartão.',
  },
  {
    id: 'sim16_4',
    topicTag: 'Firewalls, DMZ e Segurança de Terminais',
    sectionId: 'mod16-sec4',
    difficulty: 'Média',
    statement:
      'O time de operações de rede configurou um firewall corporativo com regras distintas para quatro segmentos da organização:\n\nI — Bloqueio de acesso a determinados sites e palavras-chave proibidas na navegação HTTP.\nII — Permissão de tráfego com base exclusivamente em endereços IP de origem e destino ou MAC.\nIII — Liberação seletiva de serviços com base em números de porta TCP e UDP das aplicações.\n\nAs regras I, II e III correspondem, respectivamente, às técnicas de firewall:',
    options: [
      {
        letter: 'A',
        text: 'Filtragem de pacotes, filtragem de URL e filtragem de aplicações.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverte a ordem dos dois primeiros itens: URL é o item I e filtragem de pacotes é o item II.',
      },
      {
        letter: 'B',
        text: 'Filtragem de URL, filtragem de pacotes e filtragem de aplicações.',
      },
      {
        letter: 'C',
        text: 'Filtragem de URL, inspeção com estado e filtragem de pacotes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item II descreve filtragem de pacotes por IP/MAC, e o item III descreve filtragem de aplicações por número de porta.',
      },
      {
        letter: 'D',
        text: 'Filtragem de aplicações, filtragem de pacotes e filtragem de URL.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverte o primeiro item (URL) com o terceiro item (aplicações por porta).',
      },
      {
        letter: 'E',
        text: 'Inspeção com estado, filtragem de aplicações e filtragem de URL.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Nenhum dos três itens descreve o rastreamento de respostas legítimas de sessões internas típico do SPI.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Filtragem de URL bloqueia endereços web e palavras-chave; filtragem de pacotes decide com base em endereços IP ou MAC; e filtragem de aplicações controla serviços por meio dos seus números de porta.',
  },
  {
    id: 'sim16_5',
    topicTag: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
    sectionId: 'mod16-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista de infraestrutura aplicou o comando service password-encryption em um switch Cisco IOS que já possuía senhas configuradas com enable password e line vty password, acreditando que todas as credenciais do equipamento estariam agora protegidas por hash criptográfico forte.\n\nSobre o comportamento real do Cisco IOS diante desses comandos, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O comando service password-encryption converte automaticamente enable password em enable secret.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'service password-encryption apenas ofusca senhas em texto claro com algoritmo tipo 7 e não cria nem converte para enable secret.',
      },
      {
        letter: 'B',
        text: 'O comando enable password utiliza algoritmo criptográfico mais robusto que enable secret.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os comandos: enable secret é que usa hash criptográfico forte, enquanto enable password armazena em texto claro por padrão.',
      },
      {
        letter: 'C',
        text: 'O comando service password-encryption bloqueia automaticamente o protocolo Telnet nas linhas VTY.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O bloqueio de Telnet nas linhas VTY depende do comando transport input ssh, não de service password-encryption.',
      },
      {
        letter: 'D',
        text: 'O comando service password-encryption aplica ofuscação fraca e não substitui enable secret.',
      },
      {
        letter: 'E',
        text: 'O comando service password-encryption impede que senhas futuras tenham menos de oito caracteres.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comprimento mínimo de senhas é imposto por security passwords min-length, e não por service password-encryption.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No Cisco IOS, service password-encryption aplica apenas uma ofuscação fraca (tipo 7) útil contra leitura casual no running-config, devendo ser complementada por enable secret e username ... secret para proteção criptográfica forte.',
  },
  {
    id: 'sim16_6',
    topicTag: 'Ameaças, Vulnerabilidades e Segurança Física',
    sectionId: 'mod16-sec1',
    difficulty: 'Média',
    statement:
      'Durante o levantamento de vulnerabilidades de uma rede corporativa, a equipe de segurança identificou que protocolos antigos da pilha TCP/IP, como FTP e Telnet, transmitem credenciais sem criptografia, além de existirem bugs conhecidos no sistema operacional de alguns servidores.\n\nNo modelo de classificação de vulnerabilidades de rede, essas fragilidades enquadram-se na categoria:',
    options: [
      {
        letter: 'A',
        text: 'Tecnológica, por envolver fraquezas de protocolos TCP/IP e sistemas operacionais.',
      },
      {
        letter: 'B',
        text: 'De política de segurança, por decorrer exclusivamente da ausência de DRP escrito.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Falhas intrínsecas de protocolos e sistemas operacionais pertencem à categoria tecnológica, não de política.',
      },
      {
        letter: 'C',
        text: 'De configuração, por se limitar a senhas fracas escolhidas por usuários finais.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Vulnerabilidades de configuração envolvem erros de parametrização humana; fraquezas estruturais do TCP/IP e SO são tecnológicas.',
      },
      {
        letter: 'D',
        text: 'De manutenção física, por originar-se de cabeamento mal identificado no rack.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ameaças de manutenção são físicas e não explicam falhas lógicas em protocolos TCP/IP ou sistemas operacionais.',
      },
      {
        letter: 'E',
        text: 'Ambiental, por decorrer de aquecimento excessivo dos servidores de borda.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Fatores climáticos como calor excessivo configuram ameaça física ambiental, sem relação com bugs de SO.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Vulnerabilidades tecnológicas incluem fraquezas inerentes ao conjunto de protocolos TCP/IP, deficiências de sistemas operacionais e falhas em equipamentos de rede.',
  },
  {
    id: 'sim16_7',
    topicTag: 'Malware e Tipos de Ataques à Rede',
    sectionId: 'mod16-sec2',
    difficulty: 'Difícil',
    statement:
      'Um analista de resposta a incidentes analisa dois eventos distintos registrados no mesmo mês em uma rede corporativa:\n\nEvento I — Um atacante posicionou-se entre um host administrativo e um servidor interno legítimo, interceptando e alterando silenciosamente os dados trocados durante a sessão.\nEvento II — Milhares de dispositivos comprometidos externos enviaram simultaneamente requisições massivas ao portal da empresa, exaurindo CPU e banda até derrubar o acesso dos clientes.\n\nOs Eventos I e II correspondem, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: 'Ataque de reconhecimento ativo e ataque de redirecionamento de porta.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Nenhum dos eventos descreve mapeamento inicial de IPs nem pivoteamento de portas entre hosts.',
      },
      {
        letter: 'B',
        text: 'Exploração de confiança e ataque de senha por força bruta distribuída.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O Evento I é interceptação/modificação entre pontas (MitM) e o Evento II visa derrubar a disponibilidade (DDoS), não adivinhar senhas.',
      },
      {
        letter: 'C',
        text: 'Ataque Man-in-the-Middle (acesso) e ataque DDoS (negação de serviço).',
      },
      {
        letter: 'D',
        text: 'Ataque DDoS (negação de serviço) e ataque Man-in-the-Middle (acesso).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverte diretamente a ordem dos dois eventos descritos no enunciado.',
      },
      {
        letter: 'E',
        text: 'Infecção por vírus hospedeiro e vulnerabilidade física de alimentação elétrica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ambos os eventos são ataques lógicos à rede (acesso e negação de serviço), não vírus de arquivo nem falha elétrica.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No Evento I ocorre um ataque Man-in-the-Middle (subtipo de ataque de acesso), no qual o invasor intercepta e modifica dados entre duas entidades legítimas; no Evento II ocorre um ataque DDoS (negação de serviço distribuída), que exaure recursos para impedir o acesso autorizado.',
  },
  {
    id: 'sim16_8',
    topicTag: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
    sectionId: 'mod16-sec3',
    difficulty: 'Média',
    statement:
      'Após um surto global de um worm capaz de explorar uma falha crítica em serviços de rede de sistemas operacionais corporativos, a diretoria questionou qual medida preventiva tem maior eficácia direta para conter a propagação desse tipo de ameaça.\n\nDe acordo com os fundamentos de mitigação de ataques, a medida mais eficaz para reduzir ataques de worms consiste em:',
    options: [
      {
        letter: 'A',
        text: 'Substituir todos os cabos de par trançado por enlaces de fibra óptica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Trocar o meio físico de transmissão não corrige vulnerabilidades de software exploradas por worms.',
      },
      {
        letter: 'B',
        text: 'Aumentar o tempo de exec-timeout nas portas console dos roteadores.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Aumentar exec-timeout inclusive reduz a segurança física da console e não tem relação com mitigação de worms.',
      },
      {
        letter: 'C',
        text: 'Armazenar backups sem senha no mesmo servidor afetado pela vulnerabilidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Backups devem ficar em local externo com senha forte e servem para recuperação, não para impedir a exploração de worms.',
      },
      {
        letter: 'D',
        text: 'Desabilitar completamente o protocolo DNS em toda a rede corporativa.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Desativar DNS inviabiliza serviços essenciais da rede e não corrige a brecha de sistema operacional explorada pelo worm.',
      },
      {
        letter: 'E',
        text: 'Baixar e aplicar atualizações e patches de segurança do fabricante do sistema.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Como worms exploram vulnerabilidades conhecidas para se autorreplicar pela rede, o meio mais eficaz para reduzir esse tipo de ataque é baixar e aplicar regularmente atualizações e patches críticos de segurança do fornecedor.',
  },
  {
    id: 'sim16_9',
    topicTag: 'Firewalls, DMZ e Segurança de Terminais',
    sectionId: 'mod16-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao elaborar a cartilha de boas práticas de senhas para os colaboradores de uma empresa, a área de segurança da informação listou recomendações contra ataques de força bruta e engenharia social.\n\nTodas as recomendações abaixo fortalecem a segurança das senhas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Combinar letras maiúsculas, minúsculas, números e símbolos especiais.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Aumentar a complexidade de caracteres é recomendação correta; o enunciado solicita a exceção.',
      },
      {
        letter: 'B',
        text: 'Alterar as senhas periodicamente para limitar a janela de exposição.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A troca periódica reduz o impacto de eventual vazamento e é prática correta; busca-se a exceção.',
      },
      {
        letter: 'C',
        text: 'Utilizar no mínimo oito caracteres, preferencialmente dez ou mais.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O comprimento mínimo de 8 caracteres (preferencialmente 10+) é diretriz correta; pede-se a exceção.',
      },
      {
        letter: 'D',
        text: 'Anotar a senha em etiqueta colada no monitor para evitar bloqueios.',
      },
      {
        letter: 'E',
        text: 'Evitar palavras de dicionário, nomes de parentes e datas de nascimento.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Evitar dados previsíveis e biográficos protege contra engenharia social e é prática correta; pede-se a exceção.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Jamais se deve anotar senhas em locais óbvios como monitores ou mesas de trabalho, pois isso expõe diretamente as credenciais a qualquer pessoa com acesso físico ao ambiente.',
  },
  {
    id: 'sim16_10',
    topicTag: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
    sectionId: 'mod16-sec5',
    difficulty: 'Média',
    statement:
      'Em um roteador Cisco IOS configurado para acesso administrativo seguro via SSH, um auditor precisa verificar se o serviço SSH está ativo na versão 2 e listar quais sessões SSH de administradores encontram-se conectadas no momento.\n\nNo modo EXEC privilegiado, os dois comandos adequados para realizar essas verificações são:',
    options: [
      {
        letter: 'A',
        text: 'show ip route e show mac address-table',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Exibem tabela de roteamento e tabela CAM de endereços MAC, sem informações sobre o serviço ou sessões SSH.',
      },
      {
        letter: 'B',
        text: 'show ip ssh e show ssh',
      },
      {
        letter: 'C',
        text: 'show cdp neighbors e show version',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Exibem vizinhos descobertos via CDP e dados de hardware/IOS, não o estado das sessões SSH ativas.',
      },
      {
        letter: 'D',
        text: 'ip ssh version 2 e transport input ssh',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'São comandos de configuração (global e linha VTY), e não comandos de verificação em modo EXEC privilegiado.',
      },
      {
        letter: 'E',
        text: 'show interfaces status e show vlan brief',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Verificam apenas portas físicas de switch e VLANs atribuídas, sem relação com sessões SSH.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No Cisco IOS, show ip ssh exibe o status, a versão ativa e os parâmetros do servidor SSH, enquanto show ssh lista as sessões SSH ativas conectadas ao dispositivo.',
  },
  {
    id: 'sim16_11',
    topicTag: 'Ameaças, Vulnerabilidades e Segurança Física',
    sectionId: 'mod16-sec1',
    difficulty: 'Média',
    statement:
      'Uma sala de telecomunicações localizada em uma planta petroquímica opera sem controle adequado de climatização, apresentando períodos de calor extremo no verão e umidade muito baixa no inverno, o que compromete o resfriamento e favorece o acúmulo de eletricidade estática no ambiente.\n\nNa classificação das quatro classes de ameaças físicas, essa condição enquadra-se como ameaça:',
    options: [
      {
        letter: 'A',
        text: 'De hardware, pois envolve furto deliberado de switches e servidores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Ameaças de hardware referem-se a danos físicos diretos ou subtração de ativos, não às condições climáticas da sala.',
      },
      {
        letter: 'B',
        text: 'Elétrica, pois deriva exclusivamente de blecautes na concessionária.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Ameaças elétricas tratam de tensão e fornecimento de energia (surtos, quedas, blecautes), não de temperatura e umidade.',
      },
      {
        letter: 'C',
        text: 'De política, pois decorre apenas da falta de autenticação AAA.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Falta de autenticação é vulnerabilidade lógica de política, não uma classe de ameaça física climática.',
      },
      {
        letter: 'D',
        text: 'Tecnológica, pois resulta de falha de projeto na pilha TCP/IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Condições térmicas e de umidade da sala pertencem à segurança física, sem relação com o protocolo TCP/IP.',
      },
      {
        letter: 'E',
        text: 'Ambiental, pois envolve temperatura extrema e umidade fora da faixa.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Ameaças físicas ambientais englobam calor excessivo, frio extremo, umidade elevada ou ambientes excessivamente secos na sala de equipamentos.',
  },
  {
    id: 'sim16_12',
    topicTag: 'Malware e Tipos de Ataques à Rede',
    sectionId: 'mod16-sec2',
    difficulty: 'Fácil',
    statement:
      'Durante uma captura de tráfego em uma rede local onde administradores ainda utilizam protocolos sem criptografia, um agente de ameaça empregou um analisador de pacotes (sniffer) como o Wireshark para coletar nomes de usuário e senhas em trânsito.\n\nNo conjunto de ataques à rede, essa ação enquadra-se especificamente como:',
    options: [
      {
        letter: 'A',
        text: 'Ataque de negação de serviço por inundação de quadros de broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'DoS visa indisponibilizar o serviço; o cenário descreve coleta silenciosa de credenciais em trânsito.',
      },
      {
        letter: 'B',
        text: 'Infecção por worm autorreplicável entre estações de trabalho da LAN.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Não há código malicioso autorreplicável no cenário, mas sim captura de credenciais com sniffer.',
      },
      {
        letter: 'C',
        text: 'Ameaça física de manutenção causada por cabeamento sem rotulagem.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A captura de pacotes com Wireshark é uma ameaça lógica de rede, não uma ameaça física de manutenção.',
      },
      {
        letter: 'D',
        text: 'Ataque de senha, pertencente à categoria geral de ataques de acesso.',
      },
      {
        letter: 'E',
        text: 'Filtragem de pacotes com estado executada por firewall de perímetro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Stateful Packet Inspection é um mecanismo de defesa em firewalls, não uma técnica ofensiva de captura de senhas.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Ataques de senha — um dos quatro subtipos de ataques de acesso — podem ser executados por força bruta, cavalos de Troia ou captura de credenciais com sniffers de pacotes como o Wireshark.',
  },
  {
    id: 'sim16_13',
    topicTag: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
    sectionId: 'mod16-sec3',
    difficulty: 'Difícil',
    statement:
      'Uma empresa decidiu centralizar o gerenciamento administrativo de seus roteadores e switches Cisco IOS utilizando um servidor AAA dedicado. O arquiteto de segurança exigiu que o protocolo escolhido criptografe todo o corpo do pacote trocado entre o roteador e o servidor AAA (e não apenas a senha) e mantenha separação clara entre autenticação, autorização e contabilidade.\n\nConsiderando os protocolos AAA adotados em redes corporativas, o protocolo que atende integralmente a esses requisitos é:',
    options: [
      {
        letter: 'A',
        text: 'RADIUS sobre UDP, pois criptografa integralmente todo o corpo do pacote.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'RADIUS utiliza UDP, combina autenticação e autorização e criptografa apenas a senha no pacote, não todo o corpo.',
      },
      {
        letter: 'B',
        text: 'TACACS+ sobre TCP porta 49, que criptografa o corpo completo e separa o AAA.',
      },
      {
        letter: 'C',
        text: 'Telnet sobre TCP porta 23, que separa autorização e contabilidade em texto claro.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Telnet é protocolo de terminal remoto sem criptografia, não um protocolo de servidor AAA.',
      },
      {
        letter: 'D',
        text: 'SNMPv1 sobre UDP, que autentica administradores e grava auditoria criptografada.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'SNMPv1 é protocolo de monitoramento que usa community strings em texto claro e não substitui AAA.',
      },
      {
        letter: 'E',
        text: 'RADIUS sobre TCP porta 49, que exige desativação do pilar de contabilidade.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'TCP porta 49 pertence ao TACACS+, não ao RADIUS; além disso, nenhum dos dois exige desativar contabilidade.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O protocolo TACACS+ opera sobre TCP porta 49, criptografa todo o corpo do pacote (não apenas a senha como no RADIUS) e separa completamente os processos de autenticação, autorização e contabilidade, sendo preferido para administração de dispositivos Cisco.',
  },
  {
    id: 'sim16_14',
    topicTag: 'Firewalls, DMZ e Segurança de Terminais',
    sectionId: 'mod16-sec4',
    difficulty: 'Média',
    statement:
      'Um analista de redes analisa o comportamento de um firewall de borda com Inspeção de Pacotes com Estado (SPI) operando entre a LAN interna e a internet. Um host externo envia um pacote TCP não solicitado tentando iniciar conexão diretamente para uma estação de trabalho da LAN interna, sem que exista regra explícita liberando esse acesso.\n\nNesse cenário, o comportamento padrão do firewall com SPI será:',
    options: [
      {
        letter: 'A',
        text: 'Encaminhar o pacote à estação interna e criar uma entrada temporária na tabela.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O SPI só cria entradas dinâmicas de retorno para conexões iniciadas legitimamente de dentro para fora, nunca para pacotes externos não solicitados.',
      },
      {
        letter: 'B',
        text: 'Redirecionar automaticamente o pacote para a porta console do roteador de borda.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A porta console é interface física local de gerência e não recebe tráfego redirecionado de firewall.',
      },
      {
        letter: 'C',
        text: 'Bloquear o pacote por não corresponder a uma resposta de solicitação interna.',
      },
      {
        letter: 'D',
        text: 'Aceitar o pacote desde que o endereço MAC de origem pertença ao provedor ISP.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O firewall SPI avalia o estado da sessão na tabela de conexões, e não apenas o endereço MAC do enlace do provedor.',
      },
      {
        letter: 'E',
        text: 'Permitir o pacote em modo texto claro e convertê-lo automaticamente em sessão VPN.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Firewalls SPI não convertem pacotes externos não solicitados em sessões VPN automaticamente.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Na Inspeção de Pacotes com Estado (Stateful Packet Inspection), pacotes recebidos da rede externa só são aceitos se corresponderem a uma resposta legítima de uma solicitação iniciada por um host interno (ou se houver permissão explícita).',
  },
  {
    id: 'sim16_15',
    topicTag: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
    sectionId: 'mod16-sec5',
    difficulty: 'Fácil',
    statement:
      'Como parte do procedimento de hardening de um roteador Cisco IOS recém-implantado na borda da rede, o administrador precisa reduzir a superfície de ataque desativando serviços que não serão utilizados e encerrando sessões administrativas ociosas na console.\n\nAssinale a alternativa que apresenta comandos Cisco IOS coerentes com essas duas ações.',
    options: [
      {
        letter: 'A',
        text: 'no ip http server, no service dhcp e exec-timeout 5 0',
      },
      {
        letter: 'B',
        text: 'ip http server, service dhcp e exec-timeout 0 0',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Habilita serviços desnecessários e configura exec-timeout 0 0, que desativa completamente o encerramento por inatividade.',
      },
      {
        letter: 'C',
        text: 'transport input all, no shutdown e login',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Habilita todos os protocolos incluindo Telnet e ativa interfaces em vez de desligar portas ociosas.',
      },
      {
        letter: 'D',
        text: 'enable password cisco, no service password-encryption e cdp run',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Adota senha fraca em texto claro, remove a ofuscação de senhas e mantém o protocolo de descoberta CDP ativo.',
      },
      {
        letter: 'E',
        text: 'ip domain-name default, transport input telnet e no login',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Habilita Telnet em texto claro e remove a exigência de autenticação (no login), enfraquecendo o dispositivo.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os comandos no ip http server e no service dhcp desativam serviços desnecessários no roteador, enquanto exec-timeout 5 0 encerra automaticamente sessões administrativas ociosas após 5 minutos.',
  },
];
