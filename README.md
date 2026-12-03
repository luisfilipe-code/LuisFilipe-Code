# Luis Filipe — Portfólio

Portfólio pessoal de desenvolvimento web, com quatro projetos, apresentação profissional e currículo para download. Site estático em HTML, CSS e JavaScript, sem dependências de execução.

## Executar localmente

Abra `index.html` no navegador ou, com Node.js instalado, execute `npx serve .` na pasta do projeto.

## Estrutura

- `index.html`: conteúdo, navegação e links dos projetos.
- `style.css`: identidade visual, composição dos projetos e responsividade.
- `script.js`: animação generativa em Canvas 2D.
- `curriculo.pdf`: currículo disponibilizado para download.

## Animação

A escultura é composta por 42 curvas, com 160 segmentos por curva. Funções trigonométricas definem as coordenadas; o tempo e a posição suavizada do ponteiro alteram a composição. `requestAnimationFrame` coordena a renderização. A animação pausa fora da área visível e quando a aba está oculta, e respeita a preferência por movimento reduzido.

## Publicação

Envie os arquivos para a raiz do repositório `luisfilipe-code.github.io`. Em Settings > Pages, selecione a branch main e a pasta / (root).

As artes dos projetos são ilustrações em CSS, não capturas das aplicações. Os links antigos do GitHub Pages devem ser confirmados após a alteração do username. Revise os dados pessoais do currículo antes de publicar.

O portfólio foi desenvolvido com apoio de IA; a manutenção e a revisão do código fazem parte do processo de aprendizado.
