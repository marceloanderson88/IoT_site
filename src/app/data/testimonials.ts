export interface Testimonial {
  name: string;
  role: string;
  content: string;
  initials: string;
}

// Placeholders — substitua por depoimentos reais antes de publicar.
export const testimonials: Testimonial[] = [
  {
    name: "Ricardo M.",
    role: "Estudante de Engenharia Elétrica",
    content:
      "Eu já tinha tentado aprender Arduino vendo vídeos soltos no YouTube e travava sempre. O curso me ajudou a organizar o caminho, perdi o medo de soldar e finalmente terminei meu primeiro projeto com sensor.",
    initials: "RM",
  },
  {
    name: "Camila S.",
    role: "Professora de curso técnico",
    content:
      "Adotei partes do conteúdo nas minhas aulas. As apostilas são objetivas e os projetos são fáceis de adaptar para a sala. Os alunos se engajaram muito mais com a parte prática.",
    initials: "CS",
  },
  {
    name: "Felipe T.",
    role: "Maker e hobbista",
    content:
      "Os módulos de soldagem e IoT valem o curso inteiro. Hoje monto meus próprios circuitos e já tenho dois projetos rodando em casa com ESP32 enviando dados pra dashboard.",
    initials: "FT",
  },
];
