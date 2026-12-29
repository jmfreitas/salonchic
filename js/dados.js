// Catálogo do salão. Para juntar um penteado ou uma maquilhagem, acrescenta aqui uma entrada
// e as imagens img/<area>/<id>-1.webp a -4.webp e <id>-final.webp.
// passo4: false usa a imagem final no quarto passo.
const CATALOGO = {
  "cabelo": [
    {
      "id": "meio-preso",
      "nome": "Meio preso com laço",
      "nivel": "fácil",
      "precisa": "1 elástico e 1 laço",
      "preco": 8,
      "frase": "Um laço grande e o resto do cabelo solto.",
      "cor": "#9CD3F0",
      "passos": [
        "Penteia o cabelo todo para trás, bem lisinho.",
        "Junta só a parte de cima, de uma orelha à outra. O resto fica solto.",
        "Prende essa parte com um elástico, a meio da cabeça.",
        "Põe o laço por cima do elástico, para o esconder."
      ],
      "dica": "se o laço escorregar, passa um gancho por dentro dele e do elástico.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "rabo-virado",
      "nome": "Rabo virado",
      "nivel": "fácil",
      "precisa": "1 elástico",
      "preco": 9,
      "frase": "Simples de frente, torcidinho atrás.",
      "cor": "#A9E0C6",
      "passos": [
        "Faz um rabo de cavalo baixo, junto à nuca, e deixa o elástico um pouco folgado.",
        "Com os dedos, abre um buraquinho no cabelo logo acima do elástico.",
        "Passa o rabo por dentro do buraco, de cima para baixo.",
        "Puxa até ao fim e separa o rabo em duas partes para apertar. Os dois lados ficam torcidinhos."
      ],
      "dica": "repete com outro elástico mais abaixo e o rabo fica quase uma trança.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "rabo-de-bolhas",
      "nome": "Rabo de bolhas",
      "nivel": "fácil",
      "precisa": "4 ou 5 elásticos coloridos",
      "preco": 10,
      "frase": "Quatro bolhas, com elásticos de cores.",
      "cor": "#CDB9F5",
      "passos": [
        "Faz um rabo de cavalo alto e firme.",
        "Põe outro elástico uns três dedos abaixo do primeiro.",
        "Puxa o cabelo ao de leve para os lados, entre os dois elásticos, até formar uma bolha.",
        "Repete até perto das pontas."
      ],
      "dica": "segura o elástico de baixo enquanto puxas, para a bolha não se desmanchar.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "dois-carrapitos",
      "nome": "Dois carrapitos",
      "nivel": "médio",
      "precisa": "4 elásticos e alguns ganchos",
      "preco": 12,
      "frase": "Um de cada lado, bem lá no alto.",
      "cor": "#FFCB4D",
      "passos": [
        "Divide o cabelo ao meio com o cabo do pente, da testa até à nuca.",
        "Prende cada lado num totó alto.",
        "Torce um dos totós e enrola-o à volta do próprio elástico, como um caracol.",
        "Prende a ponta com outro elástico ou com ganchos e repete do outro lado."
      ],
      "dica": "olha para a boneca de frente antes de enrolar, para os dois totós ficarem à mesma altura.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "tranca-classica",
      "nome": "Trança clássica",
      "nivel": "médio",
      "precisa": "2 elásticos",
      "preco": 12,
      "frase": "Três cores a passear umas por cima das outras.",
      "cor": "#FFA6C9",
      "passos": [
        "Faz um rabo de cavalo na nuca e divide-o em 3 madeixas iguais: cor-de-rosa, amarela e azul no desenho.",
        "Passa a madeixa da direita (azul) por cima da do meio. Agora a azul está no meio.",
        "Passa a madeixa da esquerda (cor-de-rosa) por cima da do meio. Agora a cor-de-rosa está no meio.",
        "Continua, uma vez de cada lado, até perto das pontas, e prende com um elástico."
      ],
      "dica": "para aprenderes, ata uma fitinha de cor diferente em cada madeixa e diz em voz alta: “direita ao meio, esquerda ao meio”.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "carrapito-bailarina",
      "nome": "Carrapito de bailarina",
      "nivel": "médio",
      "precisa": "2 elásticos, ganchos e 1 fita",
      "preco": 13,
      "frase": "Pronta para subir ao palco.",
      "cor": "#FFAB8F",
      "passos": [
        "Faz um rabo de cavalo alto e alisa bem os lados.",
        "Torce o rabo inteiro, sempre para o mesmo lado, até parecer uma cordinha.",
        "Enrola a cordinha à volta do elástico e esconde a ponta por baixo.",
        "Prende com ganchos ou com outro elástico e passa a fita à volta do carrapito."
      ],
      "dica": "umas gotinhas de água nos lados ajudam a assentar os cabelos espetados.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "coroa-de-trancas",
      "nome": "Coroa de tranças",
      "nivel": "caprichado",
      "precisa": "2 elásticos, ganchos e flores para enfeitar",
      "preco": 22,
      "frase": "Duas tranças a fazer de tiara, com flores.",
      "cor": "#FFCB4D",
      "passos": [
        "Divide o cabelo ao meio e faz uma trança de cada lado, a começar atrás da orelha.",
        "Leva uma das tranças por cima da cabeça, como uma bandolete, e prende com ganchos.",
        "Leva a outra trança por cima, no sentido contrário, logo atrás da primeira.",
        "Esconde as pontas debaixo das tranças, prende e enfeita com flores."
      ],
      "dica": "se o cabelo da boneca for curto, prende as pontas no alto da cabeça, onde as tranças se encontram, e tapa com uma flor.",
      "antes": "tranca-classica",
      "passo4": false
    },
    {
      "id": "ondas",
      "nome": "Ondas sem calor",
      "nivel": "fácil",
      "precisa": "pulverizador com água e 4 a 6 elásticos",
      "preco": 10,
      "frase": "Dormir de tranças, acordar com ondas.",
      "cor": "#9CD3F0",
      "passos": [
        "Borrifa o cabelo com água até ficar húmido, sem pingar, e penteia.",
        "Divide-o em 4 madeixas e faz uma trança em cada uma.",
        "Deixa secar até ao dia seguinte.",
        "Quando estiver bem seco, solta as tranças e abre as ondas com os dedos, sem escova."
      ],
      "dica": "quanto mais finas forem as tranças, mais apertadas ficam as ondas. Em cabelo sintético, o efeito pode ser leve.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "coracao",
      "nome": "Coração",
      "nivel": "médio",
      "precisa": "2 elásticos",
      "preco": 16,
      "frase": "Um coração feito com o próprio cabelo.",
      "cor": "#A9E0C6",
      "passos": [
        "Prende a parte de cima do cabelo com um elástico, a meio da cabeça.",
        "Abre um buraquinho acima do elástico e passa o rabo por dentro, de cima para baixo.",
        "Divide esse rabo em duas madeixas e torce cada uma, uma para cada lado.",
        "Curva as duas para fora, junta as pontas em baixo e prende com um elástico. Ajeita com os dedos até parecer um coração."
      ],
      "dica": "se o coração não segurar a forma, prende cada curva com um gancho.",
      "antes": "rabo-virado",
      "passo4": false
    },
    {
      "id": "tranca-com-fita",
      "nome": "Trança com fita",
      "nivel": "médio",
      "precisa": "2 elásticos e 1 fita um pouco mais comprida do que o cabelo",
      "preco": 14,
      "frase": "Uma fita escondida entre as madeixas.",
      "cor": "#FFAB8F",
      "passos": [
        "Faz um rabo de cavalo na nuca, ata a fita ao elástico e divide o cabelo em 2 madeixas. A fita fica no meio.",
        "Passa a madeixa da direita por cima da fita. Agora essa madeixa está no meio.",
        "Passa a madeixa da esquerda por cima da do meio.",
        "Continua como na trança clássica, prende com um elástico e faz um laço com a ponta da fita."
      ],
      "dica": "uma fita larga vê-se melhor, mas uma fina é mais fácil de entrançar.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "espinha-de-peixe",
      "nome": "Espinha de peixe",
      "nivel": "médio",
      "precisa": "2 elásticos",
      "preco": 15,
      "frase": "Fininha como a cauda de uma sereia.",
      "cor": "#CDB9F5",
      "passos": [
        "Faz um rabo de cavalo na nuca e divide-o em 2 madeixas grossas.",
        "Tira um fiozinho da parte de fora da madeixa direita e passa-o por cima, para se juntar à esquerda.",
        "Faz o mesmo do outro lado: um fiozinho de fora da esquerda passa para a direita.",
        "Repete até perto das pontas e prende com um elástico."
      ],
      "dica": "quanto mais finos forem os fiozinhos, mais bonita fica a espinha.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "laco-de-cabelo",
      "nome": "Laço de cabelo",
      "nivel": "caprichado",
      "precisa": "1 elástico e ganchos",
      "preco": 18,
      "frase": "Este laço não se põe: faz-se de cabelo.",
      "cor": "#A9E0C6",
      "passos": [
        "Faz um rabo de cavalo alto.",
        "Na última volta do elástico, não puxes o cabelo até ao fim: deixa uma argola em cima e a ponta para baixo.",
        "Divide a argola em duas partes e abre uma para cada lado.",
        "Passa a ponta por cima do meio do laço, esconde-a atrás e prende com ganchos."
      ],
      "dica": "se a ponta for muito comprida, enrola-a mais do que uma vez à volta do meio.",
      "antes": "",
      "passo4": false
    },
    {
      "id": "tranca-embutida",
      "nome": "Trança embutida",
      "nivel": "caprichado",
      "precisa": "1 elástico",
      "preco": 20,
      "frase": "Começa lá no alto e só acaba nas pontas.",
      "cor": "#9CD3F0",
      "passos": [
        "Separa um pouco de cabelo no alto da cabeça e divide-o em 3 madeixas.",
        "Começa a entrançar. Antes de cada madeixa ir ao meio, junta-lhe um pouco de cabelo solto desse lado (verde no desenho).",
        "Continua a juntar cabelo dos dois lados até chegares à nuca.",
        "Quando já não houver cabelo solto, acaba com uma trança clássica e prende com o elástico."
      ],
      "dica": "mantém as mãos encostadas à cabeça da boneca, para a trança não ficar larga.",
      "antes": "tranca-classica",
      "passo4": false
    }
  ],
  "maquilhagem": [
    {
      "id": "natural",
      "nome": "Natural",
      "nivel": "fácil",
      "precisa": "esponja, blush, rímel e batom rosa-claro",
      "preco": 8,
      "frase": "Parece que não tem nada, mas tem.",
      "cor": "#A9E0C6",
      "passos": [
        "Passa a esponja no rosto todo, com toques leves, para a pele ficar lisinha.",
        "Faz bolinhas suaves de blush nas duas bochechas.",
        "Pinta as pestanas de cima, da raiz para as pontas.",
        "Acaba com o batom rosa-claro."
      ],
      "dica": "sorri para o espelho: a parte da bochecha que sobe é o sítio do blush.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "sardas-e-sol",
      "nome": "Sardas e sol",
      "nivel": "fácil",
      "precisa": "esponja, blush cor de pêssego, tinta castanha e amarela, pincel fino, rímel e batom",
      "preco": 8,
      "frase": "Cara de férias, mesmo no inverno.",
      "cor": "#9CD3F0",
      "passos": [
        "Passa a esponja no rosto todo, com toques leves.",
        "Põe blush cor de pêssego nas duas bochechas.",
        "Com a ponta do pincel fino, faz pintinhas castanhas no nariz e nas bochechas.",
        "Pinta um sol amarelo por baixo de um dos olhos. Acaba com o rímel e o batom."
      ],
      "dica": "as sardas ficam mais bonitas espalhadas: umas maiores, outras mais pequenas, sem as alinhar.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "batom-vermelho",
      "nome": "Batom vermelho",
      "nivel": "fácil",
      "precisa": "esponja, batom vermelho, pincel fino, lápis preto e rímel",
      "preco": 9,
      "frase": "Um clássico que nunca sai da revista.",
      "cor": "#9CD3F0",
      "passos": [
        "Prepara a pele com a esponja.",
        "Desenha o contorno dos lábios com o pincel fino.",
        "Pinta por dentro do contorno com o batom.",
        "Faz um risco preto junto às pestanas, puxa a ponta para fora e acaba com o rímel."
      ],
      "dica": "começa o contorno pelo meio do lábio de cima e vai para os cantos.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "joaninha",
      "nome": "Joaninha",
      "nivel": "fácil",
      "precisa": "tinta vermelha e preta, pincel, pincel fino, rímel e batom vermelho",
      "preco": 9,
      "frase": "Uma joaninha em cada bochecha.",
      "cor": "#FFE08A",
      "passos": [
        "Pinta um círculo vermelho em cada bochecha.",
        "Faz a cabeça preta em cima, com duas antenas, e um risco ao meio.",
        "Põe duas pintas pretas de cada lado do risco.",
        "Pinta a ponta do nariz de preto. Acaba com o rímel e o batom vermelho."
      ],
      "dica": "espera que o vermelho seque antes de pores o preto.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "coracoes",
      "nome": "Corações",
      "nivel": "fácil",
      "precisa": "blush, tinta cor-de-rosa forte, pincel, pincel fino, rímel e batom a condizer",
      "preco": 9,
      "frase": "Para dizer \"gosto de ti\" sem falar.",
      "cor": "#CDB9F5",
      "passos": [
        "Põe blush nas duas bochechas.",
        "Desenha o contorno de um coração em cada bochecha.",
        "Pinta os corações por dentro e deixa um risquinho branco, para brilharem.",
        "Faz coraçõezinhos à volta. Acaba com o rímel e o batom a condizer."
      ],
      "dica": "para o coração, faz duas bolinhas lado a lado e junta-as numa ponta em baixo.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "gatinho",
      "nome": "Gatinho",
      "nivel": "médio",
      "precisa": "esponja, tinta branca, cor-de-rosa e preta, pincel fino, rímel e uma bandolete de orelhas",
      "preco": 12,
      "frase": "Miau! Com bigodes e tudo.",
      "cor": "#FFAB8F",
      "passos": [
        "Com a esponja, faz duas manchas brancas por cima da boca.",
        "Pinta a ponta do nariz de cor-de-rosa, contorna a preto e puxa um risquinho até à boca.",
        "Faz três bigodes de cada lado e umas pintinhas no branco.",
        "Risca os olhos a preto, pinta as pestanas e põe a bandolete com orelhas."
      ],
      "dica": "faz os bigodes de dentro para fora, com um gesto rápido.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "coelhinha",
      "nome": "Coelhinha",
      "nivel": "médio",
      "precisa": "esponja, tinta branca, cor-de-rosa e preta, pincel fino, blush, rímel e uma bandolete de orelhas",
      "preco": 12,
      "frase": "Com dentinhos e orelhas caídas.",
      "cor": "#A9E0C6",
      "passos": [
        "Com a esponja, faz duas manchas brancas por cima da boca.",
        "Pinta a ponta do nariz de cor-de-rosa e puxa um risquinho preto até à boca.",
        "Pinta dois dentes brancos por baixo da boca, contorna-os a preto e faz os bigodes.",
        "Põe blush, pinta as pestanas e coloca a bandolete de orelhas."
      ],
      "dica": "sem bandolete, corta as orelhas em cartolina e cola-as numa fita.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "festa",
      "nome": "Brilho de festa",
      "nivel": "médio",
      "precisa": "sombra dourada, sombra castanha, brilhantes, rímel, blush e batom cor de cereja",
      "preco": 13,
      "frase": "Para a noite de Ano Novo.",
      "cor": "#CDB9F5",
      "passos": [
        "Pinta as pálpebras de dourado.",
        "Passa a sombra mais escura na parte de cima, para dar profundidade, e pinta as pestanas.",
        "Dá toques de brilhantes por cima da sombra.",
        "Põe um pouco de blush e o batom cor de cereja."
      ],
      "dica": "sacode o pincel antes de usar os brilhantes, para não caírem nas bochechas.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "primavera",
      "nome": "Primavera",
      "nivel": "médio",
      "precisa": "sombra cor-de-rosa, tintas de várias cores, pincel fino, rímel e batom rosa",
      "preco": 14,
      "frase": "Um jardim ao lado dos olhos.",
      "cor": "#FFE08A",
      "passos": [
        "Pinta as pálpebras de cor-de-rosa clarinho.",
        "Faz folhinhas verdes no alto das bochechas.",
        "Pinta as flores: cinco bolinhas à volta de uma bolinha amarela.",
        "Acaba com as pestanas e o batom rosa."
      ],
      "dica": "deixa secar as folhas antes das flores, para as cores não se misturarem.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "arco-iris",
      "nome": "Arco-íris",
      "nivel": "médio",
      "precisa": "sombras azul, amarela e cor de coral, lápis preto, rímel e batom cor de coral",
      "preco": 14,
      "frase": "Três cores, uma por cima da outra.",
      "cor": "#A9E0C6",
      "passos": [
        "Pinta a pálpebra de azul, junto ao olho.",
        "Faz uma faixa amarela por cima da azul.",
        "Por cima da amarela, faz a última faixa, cor de coral.",
        "Risca os olhos a preto, pinta as pestanas e põe o batom."
      ],
      "dica": "limpa o pincel num lenço antes de mudar de cor.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "rainha-do-gelo",
      "nome": "Rainha do gelo",
      "nivel": "médio",
      "precisa": "sombra azul-clara e azul-forte, tinta branca, pincel fino, rímel e batom azul",
      "preco": 14,
      "frase": "Um floco de neve nunca é igual a outro.",
      "cor": "#9CD3F0",
      "passos": [
        "Pinta as pálpebras de azul-claro.",
        "Passa o azul mais forte por cima, até perto da sobrancelha.",
        "Desenha um floco de neve grande e um pequeno em cada bochecha.",
        "Faz uma tiara na testa, com um floco ao meio e bolinhas brancas. Acaba com o rímel e o batom azul."
      ],
      "dica": "para o floco, cruza três riscos como um asterisco e põe um V em cada ponta.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "galaxia",
      "nome": "Galáxia",
      "nivel": "médio",
      "precisa": "sombra roxa e azul-escura, tinta branca e amarela, pincel, pincel fino, rímel e batom roxo",
      "preco": 15,
      "frase": "O céu da noite à volta dos olhos.",
      "cor": "#FFA6C9",
      "passos": [
        "Pinta as pálpebras de roxo.",
        "Com o azul-escuro, contorna o roxo e desce até às bochechas. Põe mais roxo por dentro.",
        "Pinta estrelas e pintinhas brancas por cima do azul.",
        "Faz uma lua amarela na testa. Acaba com o rímel e o batom roxo."
      ],
      "dica": "para as pintinhas, usa a ponta de um palito com pouca tinta.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "sereia",
      "nome": "Sereia",
      "nivel": "caprichado",
      "precisa": "sombras lilás e verde-água, tintas das mesmas cores, tinta branca, pincel fino, rímel e batom lilás",
      "preco": 18,
      "frase": "Escamas nas bochechas, acabadas de sair do mar.",
      "cor": "#FFA6C9",
      "passos": [
        "Pinta a pálpebra de verde-água e a parte de cima de lilás.",
        "No alto das bochechas, faz filas de meias-luas, como escamas, a trocar de cor.",
        "Pinta bolinhas brancas à volta, como pérolas.",
        "Põe o batom lilás e pinta as pestanas."
      ],
      "dica": "uma rede de fruta encostada ao rosto da boneca serve de molde para as escamas.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "tigre",
      "nome": "Tigre",
      "nivel": "caprichado",
      "precisa": "tinta laranja, branca, preta e cor-de-rosa, duas esponjas, pincel fino, rímel e batom castanho",
      "preco": 18,
      "frase": "Grrr! Riscas da testa ao queixo.",
      "cor": "#A9E0C6",
      "passos": [
        "Com uma esponja, pinta o rosto todo de laranja.",
        "Com outra esponja, põe branco à volta dos olhos, por cima da boca, no queixo e nos lados.",
        "Faz riscas pretas na testa e nas bochechas, grossas por fora e fininhas na ponta.",
        "Pinta o nariz cor-de-rosa, faz as pintinhas dos bigodes e risca os olhos a preto. Acaba com o rímel e o batom."
      ],
      "dica": "faz uma risca de um lado e logo a igual do outro, para o tigre ficar certinho.",
      "antes": "",
      "passo4": true
    },
    {
      "id": "borboleta",
      "nome": "Borboleta",
      "nivel": "caprichado",
      "precisa": "tintas laranja, amarela, branca e preta, pincel fino, rímel e batom cor de tijolo",
      "preco": 20,
      "frase": "Abre as asas à volta dos olhos.",
      "cor": "#9CD3F0",
      "passos": [
        "Desenha as asas a preto: duas grandes à volta dos olhos e duas pequenas nas bochechas.",
        "Pinta as de cima de laranja e as de baixo de amarelo.",
        "Põe pintinhas brancas nas pontas e risquinhos pretos nas asas de baixo.",
        "Pinta o corpo da borboleta no nariz, com duas antenas. Acaba com as pestanas e o batom."
      ],
      "dica": "faz primeiro uma asa e depois a outra, sempre a comparar os dois lados.",
      "antes": "",
      "passo4": true
    }
  ]
};
