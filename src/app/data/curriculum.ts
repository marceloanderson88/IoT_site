export interface Module {
  id: number;
  title: string;
  summary: string;
  topics: string[];
  deliverables: string[];
}

export const curriculum: Module[] = [
  {
    id: 1,
    title: "Introdução à Eletrônica",
    summary:
      "Os fundamentos para começar com segurança: tensão, corrente, resistência e leitura de circuitos.",
    topics: [
      "O que é eletrônica",
      "Diferença entre elétrica e eletrônica",
      "Corrente, tensão e resistência",
      "Lei de Ohm",
      "Potência elétrica",
      "Multímetro e medições básicas",
      "Segurança no manuseio de componentes",
    ],
    deliverables: [
      "Apostila introdutória em PDF",
      "Videoaulas explicativas",
      "Exercícios de fixação",
    ],
  },
  {
    id: 2,
    title: "Componentes Eletrônicos",
    summary:
      "Identificação visual e funcional dos componentes mais usados em projetos maker.",
    topics: [
      "Resistores",
      "LEDs",
      "Capacitores",
      "Diodos",
      "Transistores",
      "Botões e chaves",
      "Sensores básicos",
      "Relés e atuadores",
      "Protoboard e jumpers",
    ],
    deliverables: [
      "Tabela visual de componentes",
      "Guia de identificação rápida",
      "Atividades práticas",
    ],
  },
  {
    id: 3,
    title: "Montagem de Circuitos",
    summary:
      "Da leitura do esquema à protoboard: monte circuitos limpos, organizados e funcionais.",
    topics: [
      "Como ler diagramas simples",
      "Como montar circuitos na protoboard",
      "Alimentação de circuitos",
      "Erros comuns em montagens",
      "Testes com multímetro",
      "Organização da bancada",
    ],
    deliverables: [
      "Apostila com exemplos comentados",
      "Vídeos de montagem passo a passo",
      "Checklist de testes",
    ],
  },
  {
    id: 4,
    title: "Soldagem de Componentes",
    summary:
      "Técnicas, ferramentas e cuidados para soldar com precisão e segurança.",
    topics: [
      "Tipos de solda",
      "Ferramentas necessárias",
      "Cuidados com ferro de solda",
      "Técnicas de soldagem",
      "Solda fria e erros comuns",
      "Dessoldagem",
      "Soldagem em placas",
      "Acabamento e inspeção visual",
    ],
    deliverables: [
      "Guia completo de soldagem",
      "Vídeos demonstrativos",
      "Lista de materiais recomendados",
    ],
  },
  {
    id: 5,
    title: "Introdução aos Microcontroladores",
    summary:
      "Arduino e ESP32 do zero: do primeiro LED ao acionamento de sensores e atuadores.",
    topics: [
      "O que são microcontroladores",
      "Arduino, ESP32 ou placas similares",
      "Entradas e saídas digitais",
      "Entradas analógicas",
      "Controle de LEDs",
      "Leitura de sensores",
      "Acionamento de atuadores",
      "Primeiros códigos",
    ],
    deliverables: [
      "Apostila de programação para eletrônica",
      "Códigos de exemplo prontos",
      "Projetos guiados",
    ],
  },
  {
    id: 6,
    title: "IoT na Prática",
    summary:
      "Conecte seus dispositivos: comunicação Wi-Fi, envio de dados e monitoramento remoto.",
    topics: [
      "O que é Internet das Coisas",
      "Sensores conectados",
      "Comunicação Wi-Fi/Bluetooth",
      "Envio de dados",
      "Monitoramento remoto",
      "Aplicações práticas",
      "Ideias de projetos IoT",
    ],
    deliverables: [
      "Apostila de IoT",
      "Videoaulas práticas",
      "Projeto final guiado",
    ],
  },
  {
    id: 7,
    title: "Projeto Final",
    summary:
      "Aplique tudo em um projeto autoral. Defina, monte, programe, teste e apresente.",
    topics: [
      "Definição do problema",
      "Escolha de sensores",
      "Montagem do circuito",
      "Programação do microcontrolador",
      "Testes e validação",
      "Apresentação do projeto",
    ],
    deliverables: [
      "Sensor de temperatura e umidade",
      "Sistema de irrigação simples",
      "Alarme com sensor de presença",
      "Miniestação ambiental conectada",
    ],
  },
  {
    id: 8,
    title: "Eletrônica para Crianças",
    summary:
      "Projetos lúdicos e seguros para introduzir crianças ao mundo da eletrônica: componentes coloridos, kits educativos e circuitos simples com diversão garantida.",
    topics: [
      "Por que ensinar eletrônica para crianças",
      "Componentes seguros e adequados por faixa etária",
      "Kits educativos recomendados",
      "Circuito com LEDs coloridos",
      "Projetos com buzzer e sons",
      "Montagem de semáforo simples",
      "Introdução ao Scratch com hardware",
      "Robótica básica com peças simples",
      "Dicas para pais e educadores",
    ],
    deliverables: [
      "Guia de projetos para crianças em PDF",
      "Lista de kits educativos recomendados",
      "Videoaulas com linguagem acessível",
      "Projetos passo a passo com supervisão adulta",
    ],
  },
];
