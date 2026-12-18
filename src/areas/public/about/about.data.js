/**
 * Textos e imagens da página "Sobre".
 * Tudo que o dono do site pode querer trocar fica AQUI, longe do JSX.
 */

// Fotos: coloque os arquivos na pasta `public/images/` do projeto (ou troque o caminho).
// Se o arquivo não existir, a foto simplesmente some e o texto ocupa o espaço (veja onError no JSX).
export const OFFICE_PHOTO = '/images/oficina.jpg';
export const STORE_PHOTO = '/images/loja.jpg';

// "Ícones" são nomes; o JSX troca cada nome pelo desenho (assim este arquivo não importa React).
export const OFFICE_HIGHLIGHTS = [
  'Manutenção preventiva e corretiva',
  'Diagnóstico completo',
  'Troca de óleo',
  'Alinhamento e balanceamento',
  'Suspensão e freios',
  'Muito mais!',
];

// Os dois diferenciais que você pediu para o bloco da oficina.
export const OFFICE_VALUES = [
  { title: 'Experiência', text: 'Anos de oficina resolvendo o problema do seu carro com cuidado.' },
  { title: 'Atendimento próximo', text: 'Você fala direto com quem trabalha no seu veículo.' },
];

export const STORE_PILLARS = [
  { icon: 'award', title: 'Qualidade garantida', text: 'Produtos de marcas confiáveis.' },
  { icon: 'handshake', title: 'Preço competitivo', text: 'O melhor preço da região.' },
  { icon: 'package', title: 'Tudo para o seu veículo', text: 'Peças, óleos, fluidos e acessórios.' },
];
