# WeFood TV — Website

Site institucional do **WeFood TV**, o canal de conteúdo, jornalismo e
qualificação para o setor de gastronomia e restaurantes. Inspirado no modelo do
[Canal Restaurante](https://www.canalrestaurante.com.br).

## Sobre

Landing page estática, responsiva e sem dependências de build. Feita apenas com
HTML, CSS e JavaScript puros.

### Seções

- **Hero** — chamada principal com player em destaque e transmissão ao vivo
- **Programas** — grade de programas em destaque por categoria
- **Apresentadores** — vozes que apresentam o canal
- **Agenda** — programação da semana com destaque para o conteúdo ao vivo
- **Cursos** — trilha de qualificação e educação continuada
- **Sobre** — proposta e pilares do canal
- **Assine** — CTA com captura de e-mail (demonstração, sem back-end)

## Estrutura

```
website/
├── index.html        # página principal
├── css/styles.css    # estilos
├── js/main.js        # menu mobile, formulário e ano do rodapé
└── assets/           # recursos estáticos
```

## Como visualizar

Abra `index.html` diretamente no navegador ou sirva localmente:

```bash
cd website
python3 -m http.server 8080
# acesse http://localhost:8080
```

## Personalização

- Cores e tipografia estão centralizadas nas variáveis CSS em `:root` (topo de `css/styles.css`).
- Os textos, programas e apresentadores são placeholders e podem ser editados diretamente no `index.html`.
- O formulário de assinatura é apenas ilustrativo; integre com o seu serviço de e-mail/CRM em `js/main.js`.
