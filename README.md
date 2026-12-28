# Perfumaria: conceito de redesign com scroll storytelling

> **Conceito não oficial, estudo de UI/UX.** Projeto de portfólio sem vínculo com O Boticário. Marcas, nomes e imagens de produtos pertencem aos seus titulares. Preços e cupons são ilustrativos.

Página de e-commerce de perfumaria em que a rolagem conduz a história: o frasco gira, uma parede de pedra se ilumina, as famílias olfativas se revezam e uma caixa de presente se abre. Feita em HTML, CSS e JavaScript, sem framework nem etapa de build.

## Técnicas

| Técnica | Onde | Como |
|---|---|---|
| **Scroll-scrub de vídeo** | Hero | O `currentTime` segue o progresso do ScrollTrigger com lerp. Todo quadro do MP4 é keyframe (`-g 1`), e um novo seek só começa quando o anterior termina. |
| **Vitrine interativa** | Parede de pedra | Cada nicho é um botão. O clique acende a luz, aproxima a câmera com `transform` e abre os dados do produto, com compra direta. Funciona por teclado (setas e Esc). |
| **GSAP ScrollTrigger** | Página toda | Timelines com `scrub`, `gsap.matchMedia()` para desktop, celular e movimento reduzido, e `batch()` para as entradas. |
| **Lenis** | Página toda | Rolagem suave sincronizada com o ticker do GSAP. |
| **Canvas 2D** | Vitrine, famílias e Natal | Pétalas, brasas, gotas e pó dourado com sprites pré-renderizados, ativos só quando a seção está visível. |
| **CSS 3D** | Natal | Caixa e tampa montadas com `preserve-3d`, sem imagens nem WebGL. |

## Performance e acessibilidade

- Imagens com lazy load. Só as partículas da família ativa são desenhadas.
- Versão vertical do hero para celular e kits em carrossel com swipe.
- Com `prefers-reduced-motion`: sem scrub, vídeos ou partículas, apenas posters e fades.
- Navegação por teclado, textos alternativos e rótulos nos controles.

## Como rodar

Requer Node.js. GSAP, Lenis e fontes vêm do jsDelivr; sem internet, o site usa as cópias de `assets/vendor/`.

```bash
npx serve .
```

Abra o endereço exibido no terminal. Evite `python -m http.server`: ele não aceita requisições parciais (HTTP Range), necessárias para avançar o vídeo pela rolagem.

## Estrutura

```
index.html
css/style.css
js/main.js
assets/web/          vídeos otimizados, posters, frascos e parede em WebP
assets/vendor/       cópias locais das bibliotecas e fontes
```

## Gerar o vídeo do hero

```bash
ffmpeg -i original.mp4 -c:v libx264 -g 1 -crf 24 -preset slow -an -movflags faststart assets/web/hero-scroll.mp4
```

Os vídeos foram gerados por IA e otimizados com FFmpeg.

---

Desenvolvido por [Nathan Almeida](https://github.com/Nathan-mrs) · [@nathanz.almd](https://instagram.com/nathanz.almd)
