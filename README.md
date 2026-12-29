# Salon Chic

Salão de beleza de faz de conta para bonecas. A cliente folheia a revista, escolhe um penteado, uma maquilhagem ou os dois, junta extras e recebe um talão. A cabeleireira segue o passo a passo desenhado e soma os brilhos, a moeda do salão, na caixa. No fim, a cliente responde a um inquérito com carinhas.

- 13 penteados e 15 maquilhagens, cada um com 4 passos desenhados
- Extras para cabelo e para maquilhagem
- Preços e nome do salão editáveis em **Caixa**
- Tudo fica guardado só no navegador, sem conta nem servidor

## Abrir

Não precisa de instalação: abre o `index.html` num navegador.

## Instalar no telemóvel ou no computador

A partir do site publicado (não do ficheiro aberto na pasta):

- **Android e computador (Chrome ou Edge):** toca em **Instalar** no aviso amarelo, ou no menu do navegador.
- **iPhone e iPad (Safari):** **Partilhar → Adicionar ao ecrã principal**.

Depois da primeira abertura, funciona sem internet. Na app instalada, o ecrã mantém-se ligado enquanto ela estiver à vista.

## Atualizações

São automáticas e não há número de versão para mudar: basta fazer push. A app verifica se há novidades quando abre, quando volta ao ecrã e de 30 em 30 minutos. Se alguém estiver a meio de um pedido, espera que a janela feche. Os preços, a caixa e o pedido em curso mantêm-se.

Se juntares um ficheiro `.js` ou `.css`, acrescenta-o à lista `CODIGO` em `sw.js`.

## Publicar no GitHub Pages

Em **Settings → Pages**, escolhe **Deploy from a branch**, `main` e `/ (root)`.

## Ficheiros

| Ficheiro | O que tem |
| --- | --- |
| `js/dados.js` | Penteados e maquilhagens: textos, preços e cores |
| `js/extras.js` | Extras e respetivos preços |
| `js/app.js` | Funcionamento da app |
| `js/pwa.js` | Instalação e atualização automática |
| `sw.js` | Funcionamento sem internet |
| `css/estilo.css` | Aspeto |
| `img/` | Desenhos |
| `ferramentas/gerar_desenhos.py` | Programa em Python que gera os desenhos |

## Créditos

Tipos de letra Abril Fatface e Figtree, com licenças na pasta `fontes/`.
