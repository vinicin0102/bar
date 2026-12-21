// Aulas do curso (aba Aulas da área de membros).
// Vídeos do canal do YouTube @eusouotato, selecionados em 2026-12-20:
// fundamentos, utensílios, xaropes e passo a passo de drinks. Reacts, vlogs,
// desafios e duplicados antigos ficaram de fora.
// Em cada aula, "video" aceita link do YouTube (pode ser "não listado"), Vimeo,
// ou o link de incorporação (embed) do Panda Video ou de outra plataforma.
// Aula sem link aparece como "Liberado após a compra".
// "material" é opcional: link de um PDF ou arquivo para baixar junto com a aula.
// "id" identifica a aula no progresso do aluno: depois de publicar, não troque o id.
BAR.CURSO = {
  nome: 'Formação Completa em Mixologia',
  professor: 'Vinicius Gonzales',
  cargo: 'Mixólogo e bartender',
  modulos: [
    { titulo: 'Comece por aqui', aulas: [
      { id: 'copos-e-utensilios', titulo: 'Copos e utensílios de bar: guia completo para iniciantes', duracao: '20:24', video: 'https://www.youtube.com/watch?v=tXQdMR3hbms' },
      { id: 'utensilios', titulo: 'Os 10 utensílios que não podem faltar: monte seu kit', duracao: '19:39', video: 'https://www.youtube.com/watch?v=gszMpPz3ukY' },
      { id: 'como-estudar', titulo: 'Como fazer centenas de drinks com qualquer bebida', duracao: '4:51', video: 'https://www.youtube.com/watch?v=Joj7fMFwSQk' },
      { id: 'tecnicas', titulo: 'Batido ou mexido: como misturar um drink', duracao: '14:37', video: 'https://www.youtube.com/watch?v=NEnm7ayiRV0' }
    ] },
    { titulo: 'Fundamentos do drink', aulas: [
      { id: 'medidas', titulo: 'Free pour: medidas certas só no olho', duracao: '8:25', video: 'https://www.youtube.com/watch?v=NyOO3-1HwKs' },
      { id: 'citricos', titulo: 'Tirar ou não a parte branca do limão?', duracao: '4:45', video: 'https://www.youtube.com/watch?v=LKjjyRFYBFQ' },
      { id: 'super-suco-limao', titulo: 'Super suco de limão: 7x mais suco, por semanas', duracao: '17:13', video: 'https://www.youtube.com/watch?v=KUH9xBi8ZLw' },
      { id: 'xaropes', titulo: 'Guia definitivo de xarope de açúcar', duracao: '18:52', video: 'https://www.youtube.com/watch?v=ob80G7X_2dI' },
      { id: 'abrir-garrafas', titulo: '5 formas legais de abrir garrafas', duracao: '5:58', video: 'https://www.youtube.com/watch?v=dpH9AJrl6ME' }
    ] },
    { titulo: 'Xaropes caseiros', aulas: [
      { id: 'xarope-maracuja', titulo: 'Xarope de maracujá com especiarias', duracao: '15:27', video: 'https://www.youtube.com/watch?v=pMLYbD6AvbM' },
      { id: 'xarope-amora', titulo: 'Xarope de amora artesanal, fácil e perfeito', duracao: '16:35', video: 'https://www.youtube.com/watch?v=fhU6R7YaCsk' },
      { id: 'xarope-morango', titulo: 'Xarope de morango: como fazer', duracao: '7:22', video: 'https://www.youtube.com/watch?v=8u1cnWdK2rk' }
    ] },
    { titulo: 'Destilados na prática', aulas: [
      { id: 'destilados', titulo: '2 drinks fáceis e essenciais com gin', duracao: '15:07', video: 'https://www.youtube.com/watch?v=EUbq9NizadY' },
      { id: 'drinks-whisky', titulo: '3 drinks fáceis com whisky', duracao: '11:39', video: 'https://www.youtube.com/watch?v=TyVkaM2uK4g' },
      { id: 'drinks-vodka', titulo: '2 drinks fáceis com vodka, poucos ingredientes', duracao: '12:48', video: 'https://www.youtube.com/watch?v=EagNiogRhW8' },
      { id: 'drinks-cachaca', titulo: '2 drinks fáceis com cachaça', duracao: '11:47', video: 'https://www.youtube.com/watch?v=lJO5x-lf71U' },
      { id: 'historia-cachaca', titulo: 'A história da cachaça', duracao: '8:34', video: 'https://www.youtube.com/watch?v=6460py6CFPI' },
      { id: 'licores', titulo: '3 drinks com Campari', duracao: '13:27', video: 'https://www.youtube.com/watch?v=OLORcThH88o' },
      { id: 'drinks-vinho', titulo: '2 drinks estupidamente fáceis com vinho', duracao: '11:13', video: 'https://www.youtube.com/watch?v=Cz-T7SsbPco' }
    ] },
    { titulo: 'Clássicos brasileiros', aulas: [
      { id: 'caipirinha-tradicional', titulo: 'Caipirinha tradicional: receita, técnica e história', duracao: '14:14', video: 'https://www.youtube.com/watch?v=C8Wyojm6fUw' },
      { id: 'caipirinha-perfeita', titulo: 'A caipirinha clássica perfeita, atualizada', duracao: '10:00', video: 'https://www.youtube.com/watch?v=7aWdhaLkBnU' },
      { id: 'rabo-de-galo', titulo: 'Rabo de galo: receita e história', duracao: '7:52', video: 'https://www.youtube.com/watch?v=lKjT1Bu-F6Q' },
      { id: 'macunaima', titulo: 'Macunaíma, drink brasileiro de cachaça', duracao: '6:33', video: 'https://www.youtube.com/watch?v=7pFNhXfx7AU' },
      { id: 'batida-maracuja', titulo: 'Batida de maracujá', duracao: '6:54', video: 'https://www.youtube.com/watch?v=o3rEe2yueNI' },
      { id: 'batida-morango', titulo: 'Batida de morango com 3 ingredientes', duracao: '12:09', video: 'https://www.youtube.com/watch?v=KCgEFncei1A' },
      { id: 'batida-pacoca', titulo: 'Batida de paçoca, a forma mais fácil e gostosa', duracao: '7:27', video: 'https://www.youtube.com/watch?v=UI535AShEIU' }
    ] },
    { titulo: 'Clássicos internacionais', aulas: [
      { id: 'mojito', titulo: 'Mojito, o drink mais famoso de Cuba', duracao: '11:13', video: 'https://www.youtube.com/watch?v=b-Wr1oGe56w' },
      { id: 'daiquiri', titulo: 'Daiquiri, drink cubano de rum', duracao: '7:41', video: 'https://www.youtube.com/watch?v=ar18IrmkFcc' },
      { id: 'classicos-mexidos', titulo: 'Old Fashioned: receita, história e preparo', duracao: '15:41', video: 'https://www.youtube.com/watch?v=3Xa9TOJDEck' },
      { id: 'dry-martini', titulo: 'Dry Martini: receita e história', duracao: '9:04', video: 'https://www.youtube.com/watch?v=tCSCDxd438k' },
      { id: 'manhattan', titulo: 'Manhattan: receita e história', duracao: '9:07', video: 'https://www.youtube.com/watch?v=6Bm3KJoPezg' },
      { id: 'negroni', titulo: 'Americano e Negroni: história e receita', duracao: '8:30', video: 'https://www.youtube.com/watch?v=BQnwyMq0m9c' },
      { id: 'boulevardier', titulo: 'Boulevardier: parece Negroni, mas é melhor', duracao: '13:31', video: 'https://www.youtube.com/watch?v=kj6Cx_5lFJc' },
      { id: 'cosmopolitan', titulo: 'Cosmopolitan', duracao: '10:27', video: 'https://www.youtube.com/watch?v=a0qHc8I4B4g' },
      { id: 'margarita', titulo: 'Margarita', duracao: '10:23', video: 'https://www.youtube.com/watch?v=yxNNn15iDHA' },
      { id: 'whiskey-sour', titulo: 'Whiskey Sour', duracao: '7:15', video: 'https://www.youtube.com/watch?v=5H8jP4ZY44I' },
      { id: 'pisco-sour', titulo: 'Pisco Sour, o drink mais famoso do Chile', duracao: '10:39', video: 'https://www.youtube.com/watch?v=SGTXr4uRcqg' },
      { id: 'fitzgerald', titulo: 'Fitzgerald descomplicado', duracao: '8:14', video: 'https://www.youtube.com/watch?v=zoblAyCx_kU' }
    ] },
    { titulo: 'Spritz e refrescantes', aulas: [
      { id: 'aperol-spritz', titulo: 'O fácil e maravilhoso Aperol Spritz', duracao: '10:01', video: 'https://www.youtube.com/watch?v=ZNyYx2zXmss' },
      { id: 'spritz-qualquer-bitter', titulo: 'Como fazer spritz com qualquer bitter', duracao: '10:06', video: 'https://www.youtube.com/watch?v=hBXiIL5Upko' },
      { id: 'gin-tonica-versoes', titulo: '2 versões de gin & tônica', duracao: '12:28', video: 'https://www.youtube.com/watch?v=GArGX7wHd9A' },
      { id: 'gin-tonica-dicas', titulo: '3 dicas para o gin & tônica perfeito', duracao: '7:06', video: 'https://www.youtube.com/watch?v=cbQNRcCq9s8' },
      { id: 'paloma', titulo: 'Paloma, drink mexicano com tequila', duracao: '6:38', video: 'https://www.youtube.com/watch?v=JY-_ULLok9g' },
      { id: 'bramble', titulo: 'Bramble, drink com amora e gin', duracao: '8:02', video: 'https://www.youtube.com/watch?v=qlPxh5GrfQw' },
      { id: 'bees-knees', titulo: "Bee's Knees, drink simples com gin e mel", duracao: '7:28', video: 'https://www.youtube.com/watch?v=_BERR3Vu2Yg' }
    ] },
    { titulo: 'Modernos e de bar', aulas: [
      { id: 'moscow-mule', titulo: 'Moscow Mule + espuma fácil sem sifão', duracao: '13:37', video: 'https://www.youtube.com/watch?v=qZdZNkYnuNg' },
      { id: 'mai-tai', titulo: 'Mai Tai: receita, técnica e história', duracao: '14:12', video: 'https://www.youtube.com/watch?v=QWAz7G7UJeM' },
      { id: 'jungle-bird', titulo: 'Jungle Bird, o drink tiki com Campari', duracao: '13:09', video: 'https://www.youtube.com/watch?v=7RYmgl_ewqE' },
      { id: 'espresso-martini', titulo: 'Espresso Martini: versão amador e profissional', duracao: '12:12', video: 'https://www.youtube.com/watch?v=Ym7vSdLOR_I' },
      { id: 'bloody-mary', titulo: 'Bloody Mary: receita, lenda e personalização', duracao: '11:23', video: 'https://www.youtube.com/watch?v=3uwCBQ52EpI' },
      { id: 'pornstar-martini', titulo: 'Pornstar Martini do jeito fácil', duracao: '12:44', video: 'https://www.youtube.com/watch?v=03DA1_Bh4LQ' },
      { id: 'penicillin', titulo: 'Penicillin do jeito fácil', duracao: '10:15', video: 'https://www.youtube.com/watch?v=-4rvQRNAe7A' },
      { id: 'new-york-sour', titulo: 'New York Sour', duracao: '7:57', video: 'https://www.youtube.com/watch?v=NDC-yKYevPk' },
      { id: 'white-black-russian', titulo: 'White & Black Russian', duracao: '10:08', video: 'https://www.youtube.com/watch?v=PvchrkQH-G0' }
    ] },
    { titulo: 'Sem álcool e para festa', aulas: [
      { id: 'sem-alcool-1', titulo: '2 drinks não alcoólicos, fáceis e diferenciados', duracao: '7:16', video: 'https://www.youtube.com/watch?v=wQFQXLJBUK4' },
      { id: 'sem-alcool-2', titulo: 'Mais 2 drinks não alcoólicos', duracao: '10:58', video: 'https://www.youtube.com/watch?v=NL_WhgBzJQk' },
      { id: 'drinks-festa', titulo: '5 drinks fáceis para a primavera e para festa', duracao: '14:47', video: 'https://www.youtube.com/watch?v=kmvPFI6UoqY' },
      { id: 'lagoa-azul', titulo: 'Lagoa Azul: 2 formas de fazer o famoso drink azul', duracao: '13:40', video: 'https://www.youtube.com/watch?v=t6izLKBtUFI' }
    ] }
  ]
};
