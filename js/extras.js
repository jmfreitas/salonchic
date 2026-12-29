// Extras do salão. 'areas' diz em que revista(s) aparecem.
const EXTRAS = [
  {id:'lavar',nome:'Lavar',nota:'Com pouca água, ou a fingir',preco:3,ic:'<path d="M13 16h14l3 8v10H10V24zM16 16v-5h8v5M20 11V6h7"/><path d="M15 27h10"/>',areas:['cabelo']},
  {id:'secar',nome:'Secar',nota:'Com a toalha; o secador é só a fingir',preco:3,ic:'<path d="M6 9h20a7 7 0 010 14H6zM16 23l3 11h6l-3-11M33 12l3-1M33 20l3 1M34 16h3"/>',areas:['cabelo']},
  {id:'desembaracar',nome:'Desembaraçar',nota:'Das pontas para a raiz',preco:2,ic:'<path d="M5 11h30v8H5zM8 19v11M14 19v11M20 19v11M26 19v11M32 19v11"/>',areas:['cabelo']},
  {id:'massagem',nome:'Massagem na cabeça',nota:'Com as pontas dos dedos, devagarinho',preco:4,ic:'<path d="M20 34c-9-6-14-11-14-18a7 7 0 0114-3 7 7 0 0114 3c0 7-5 12-14 18z"/>',areas:['cabelo']},
  {id:'laco',nome:'Laço ou fita',nota:'A cliente escolhe a cor',preco:2,ic:'<path d="M20 18C14 9 5 8 5 18s9 9 15 0c6 9 15 10 15 0s-9-9-15 0zM18 22l-5 12M22 22l5 12"/>',areas:['cabelo']},
  {id:'flores',nome:'Flores no cabelo',nota:'Três flores, onde ficar melhor',preco:3,ic:'<circle cx="20" cy="20" r="4"/><circle cx="20" cy="10" r="6"/><circle cx="30" cy="17" r="6"/><circle cx="26" cy="29" r="6"/><circle cx="14" cy="29" r="6"/><circle cx="10" cy="17" r="6"/>',areas:['cabelo']},
  {id:'limpar',nome:'Limpar o rosto',nota:'Com um pano macio e húmido',preco:2,ic:'<rect x="7" y="10" width="26" height="20" rx="3"/><path d="M7 24h26M13 16c4-3 6 3 10 0s4-1 5 0"/>',areas:['maquilhagem']},
  {id:'creme',nome:'Creme a fingir',nota:'Cinco pintinhas e espalha-se',preco:2,ic:'<path d="M7 18h26v13a4 4 0 01-4 4H11a4 4 0 01-4-4zM9 10h22v8H9z"/>',areas:['maquilhagem']},
  {id:'mascara',nome:'Máscara de beleza',nota:'Com rodelas de papel nos olhos',preco:4,ic:'<path d="M20 5c9 0 13 6 13 14 0 9-6 16-13 16S7 28 7 19C7 11 11 5 20 5z"/><circle cx="14" cy="18" r="4"/><circle cx="26" cy="18" r="4"/><path d="M16 28h8"/>',areas:['maquilhagem']},
  {id:'unhas',nome:'Unhas pintadas',nota:'A cliente escolhe a cor',preco:5,ic:'<path d="M15 5h10v13H15zM12 18h16l3 6v11H9V24z"/>',areas:['maquilhagem']},
  {id:'joias',nome:'Brincos e colar',nota:'Emprestados pelo salão',preco:3,ic:'<path d="M12 8h16l7 9-15 17L5 17zM5 17h30M12 8l8 26 8-26"/>',areas:['maquilhagem']},
  {id:'perfume',nome:'Perfume a fingir',nota:'Dois pfff no ar',preco:1,ic:'<path d="M10 17h20v18H10zM16 17v-6h8v6M16 8h-5M6 5v6M10 25h20"/>',areas:['cabelo','maquilhagem']},
];
