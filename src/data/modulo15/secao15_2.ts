import type { LessonSection } from '../../types/course';
import { questoes15_2 } from './questoes/q15_2';

export const secao15_2: LessonSection = {
  id: 'mod15-sec2',
  numero: '15.2',
  titulo: 'Modelos Cliente-Servidor e Ponto a Ponto (P2P)',
  tempoLeituraMin: 6,
  palavrasChave: [
    'cliente-servidor',
    'ponto a ponto',
    'p2p',
    'peer-to-peer',
    'aplicacao p2p',
    'gnutella',
    'sistema hibrido',
    'servidor dedicado',
    'upload',
    'download',
  ],
  resumoCurto:
    'Diferenças arquiteturais entre o modelo cliente-servidor, redes ponto a ponto (P2P) e aplicações P2P distribuídas ou híbridas, incluindo requisitos de serviço em segundo plano.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'As aplicações de rede operam seguindo arquiteturas definidas que determinam qual dispositivo solicita recursos e qual dispositivo os fornece. Os dois paradigmas clássicos estudados no CCNA são o modelo Cliente-Servidor e a arquitetura Ponto a Ponto (P2P, do inglês Peer-to-Peer).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Modelo Cliente-Servidor',
    },
    {
      tipo: 'paragrafo',
      texto:
        'No modelo Cliente-Servidor, os papéis dos dispositivos são claramente separados e definidos para cada transação. O dispositivo que inicia a comunicação solicitando informações ou serviços atua como cliente, enquanto o dispositivo que armazena, processa e responde com os dados solicitados atua como servidor dedicado.',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Fluxo de download',
          texto:
            'Transferência de dados do servidor para o cliente — por exemplo, quando um cliente de e-mail baixa mensagens armazenadas em um servidor corporativo ou um navegador carrega uma página web.',
        },
        {
          rotulo: 'Fluxo de upload',
          texto:
            'Transferência de dados do cliente para o servidor — como o envio de um formulário, anexo de e-mail ou cópia de arquivo de log para um repositório central.',
        },
        {
          rotulo: 'Administração centralizada',
          texto:
            'Contas de usuário, políticas de segurança, controle de acesso e rotinas de backup ficam concentrados no servidor, simplificando a governança em ambientes corporativos.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Redes Ponto a Ponto (P2P) e Dualidade de Papéis',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em uma rede ponto a ponto, dois ou mais computadores são conectados para compartilhar recursos — como arquivos, pastas ou impressoras — sem depender de um servidor dedicado. Cada equipamento pode assumir simultaneamente o papel de cliente de um recurso remoto e servidor de um recurso local.',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo de compartilhamento mútuo em uma rede P2P',
      linguagem: 'text',
      codigo: `Ponto 1 (Host A) ── compartilha pasta local ──► Atua como SERVIDOR de arquivos
Ponto 1 (Host A) ── imprime via rede       ──► Atua como CLIENTE de impressão

Ponto 2 (Host B) ── impressora USB ligada  ──► Atua como SERVIDOR de impressão
Ponto 2 (Host B) ── acessa arquivos remotos──► Atua como CLIENTE de arquivos

Observação: não existe servidor dedicado; cada host oferece e consome serviços.`,
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Aplicações Ponto a Ponto (P2P) e Sistemas Híbridos',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Diferentemente de uma simples rede P2P local, uma aplicação P2P permite que o mesmo dispositivo atue como cliente e servidor na mesma comunicação lógica, trocando dados diretamente com outros pares pela internet sem exigir um servidor central de arquivos.',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Requisitos obrigatórios',
          texto:
            'Para operar em uma aplicação P2P, cada nó participante precisa executar uma interface de cliente (para iniciar buscas e downloads) e um serviço em segundo plano (daemon) pronto para atender requisições de outros pares.',
        },
        {
          rotulo: 'Protocolos e exemplos',
          texto:
            'Algumas aplicações P2P utilizam o protocolo Gnutella, permitindo que hosts com o cliente instalado localizem e compartilhem recursos distribuídos diretamente pela rede.',
        },
        {
          rotulo: 'Sistemas P2P híbridos',
          texto:
            'Em modelos híbridos, um servidor central atua apenas como índice de localização dos recursos (sem armazenar os arquivos em si). Após localizar qual par possui o dado desejado, a transferência ocorre diretamente ponto a ponto entre os clientes.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre Arquitetura Cliente-Servidor, Rede P2P e Aplicação P2P',
      cabecalhos: ['Critério', 'Cliente-Servidor', 'Rede P2P Local', 'Aplicação P2P (Pura ou Híbrida)'],
      linhas: [
        ['Servidor dedicado', 'Sim (centralizado)', 'Não há servidor dedicado', 'Não para os arquivos (híbrida indexa metadados)'],
        ['Papel dos dispositivos', 'Separado (cliente solicita, servidor responde)', 'Misto (cliente e servidor para recursos distintos)', 'Dual (cliente e servidor na mesma comunicação)'],
        ['Segurança e backup', 'Centralizados e auditáveis', 'Descentralizados em cada host', 'Complexos; exigem controle rigoroso de borda'],
        ['Escalabilidade', 'Depende da capacidade dos servidores', 'Limitada a pequenos grupos/escritórios', 'Alta para distribuição direta entre pares'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em corporações de infraestrutura crítica, o modelo cliente-servidor é o padrão para bancos de dados, portais internos, DNS e diretórios ativos, porque facilita backup, alta disponibilidade e controle de acesso. Aplicações P2P não autorizadas costumam ser bloqueadas em firewalls corporativos devido ao risco de malware, vazamento de dados e consumo descontrolado de banda de upload.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção à pegadinha clássica sobre sistemas P2P híbridos: o servidor de índice NÃO armazena nem transfere o arquivo final. Ele apenas indica onde o recurso está localizado para que os pares troquem o conteúdo diretamente. Outro ponto recorrente é a exigência de um serviço em segundo plano e uma interface de cliente em cada nó P2P.',
    },
  ],
  practiceQuestions: questoes15_2,
};
