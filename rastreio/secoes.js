// Partes da página de vendas, na ordem em que aparecem. Usado pelo rastreio e pelo painel.
// Se mudar a ordem ou criar uma seção no index.html, ajuste aqui também.
export const SECOES = [
  { id: 'topo', sel: '.hero', nome: 'Topo e vídeo' },
  { id: 'bio', sel: '.bio', nome: 'Quem é o Vinicius' },
  { id: 'como', sel: '.como', nome: 'Como funciona' },
  { id: 'porque', sel: '.why', nome: 'Dose certa' },
  { id: 'guia', sel: '.rec-sec', nome: 'Por dentro do guia' },
  { id: 'receita', sel: '.prova', nome: 'Escolha um drink' },
  { id: 'capitulos', sel: '[data-parte="capitulos"]', nome: 'O que tem dentro' },
  { id: 'certificado', sel: '.cert-sec', nome: 'Certificado' },
  { id: 'paraquem', sel: '.who', nome: 'Para quem é' },
  { id: 'curso', sel: '.bonus', nome: 'Curso e bônus' },
  { id: 'oferta', sel: '#planos', nome: 'Planos e preços' },
  { id: 'garantia', sel: '[data-parte="garantia"]', nome: 'Garantia' },
  { id: 'faq', sel: '[data-parte="faq"]', nome: 'Perguntas' },
  { id: 'fim', sel: '.end', nome: 'Chamada final' },
  { id: 'rodape', sel: 'footer', nome: 'Rodapé' },
];

export const PLANOS = { basico: 'Bar em Casa R$ 17,90', completo: 'Formação Completa R$ 27,90' };

export const nomeSecao = (id) => SECOES.find((s) => s.id === id)?.nome || id || '—';
export const indiceSecao = (id) => SECOES.findIndex((s) => s.id === id);
