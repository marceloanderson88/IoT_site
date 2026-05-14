export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Preciso saber eletrônica antes de começar?",
    answer:
      "Não. O curso foi pensado justamente para quem está começando do zero. Os primeiros módulos cobrem os fundamentos de forma organizada e prática, então mesmo sem experiência prévia você consegue acompanhar.",
  },
  {
    question: "O curso é 100% online?",
    answer:
      "Sim. Todo o conteúdo é online: videoaulas gravadas, apostilas em PDF e atividades práticas. Você acessa do seu computador ou dispositivo móvel, no seu ritmo, quantas vezes quiser.",
  },
  {
    question: "Preciso comprar componentes para acompanhar?",
    answer:
      "Para realizar as atividades práticas, recomendamos ter alguns componentes básicos (protoboard, jumpers, LEDs, resistores, Arduino ou ESP32, ferro de solda, etc). A lista completa está disponível na seção de materiais recomendados. Os componentes físicos NÃO estão inclusos na matrícula e devem ser adquiridos separadamente.",
  },
  {
    question: "Vou aprender a soldar de verdade?",
    answer:
      "Sim. Há um módulo inteiro dedicado à soldagem: tipos de solda, ferramentas, técnicas, cuidados de segurança, soldagem em placas, dessoldagem e inspeção visual. É uma das competências práticas mais importantes do curso.",
  },
  {
    question: "O curso ensina Arduino ou ESP32?",
    answer:
      "Os dois. Você vai aprender os conceitos gerais de microcontroladores aplicados ao Arduino e ao ESP32, com exemplos práticos de entradas digitais, leituras analógicas, controle de LEDs, leitura de sensores e acionamento de atuadores.",
  },
  {
    question: "O curso tem certificado?",
    answer:
      "Sim, ao concluir o curso e as atividades práticas você pode emitir o certificado de conclusão. O certificado é digital e inclui a carga horária total e os módulos cursados.",
  },
  {
    question: "Por quanto tempo terei acesso ao conteúdo?",
    answer:
      "Você terá acesso ao conteúdo do curso por 12 meses a partir da data da matrícula, podendo assistir às aulas e baixar as apostilas quantas vezes quiser nesse período.",
  },
  {
    question: "Posso assistir pelo celular?",
    answer:
      "Sim, a plataforma é responsiva. Para assistir às aulas e ler apostilas, o celular funciona bem. Já para programar microcontroladores e montar projetos, recomendamos um computador ou notebook.",
  },
  {
    question: "Existe alguma garantia se eu não gostar?",
    answer:
      "Sim. Você tem 7 dias de garantia incondicional após a compra. Se nesse prazo o curso não fizer sentido para você, basta solicitar o reembolso e devolvemos 100% do valor pago, sem perguntas.",
  },
];
