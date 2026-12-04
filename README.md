# Portfólio de Sérgio Badaró

Portfólio profissional para apresentar serviços de desenvolvimento web, projetos demonstrativos, tecnologias e formas de contato. A página foi construída para ajudar pequenos negócios a entenderem o processo de criação de um site e iniciarem uma conversa sobre o próprio projeto.

## Funcionalidades

- Layout responsivo para celular, tablet e desktop.
- Navegação por seções com menu adaptado para telas menores.
- Apresentação pessoal, serviços, etapas de trabalho e projetos.
- Lista de tecnologias principais e integrações possíveis.
- Seção LIVE TECH com clima, cotações e conversão de moedas usando dados de APIs externas.
- Atividade pública do GitHub com estatísticas do perfil e repositórios atualizados recentemente.
- Perguntas frequentes expansíveis.
- Formulário que monta uma mensagem personalizada e abre o WhatsApp para revisão e envio.
- Atalho fixo para contato pelo WhatsApp.
- Metadados SEO, dados estruturados, sitemap e instruções para mecanismos de busca.
- Cartão visual Open Graph/Twitter e favicon próprios para melhorar o compartilhamento.

### Pedidos de lojas virtuais

O escopo apresentado para lojas virtuais de pequeno porte é um catálogo com seleção de itens e envio do pedido pelo WhatsApp da empresa. O site não processa pagamentos, não oferece checkout e não valida transações. As integrações e funcionalidades finais devem ser combinadas com o cliente antes do desenvolvimento.

### Privacidade do formulário

O formulário de contato não envia dados a um servidor nem os armazena. Ao enviar, os dados são usados para preparar uma mensagem e abrir o WhatsApp; a pessoa pode revisar e decidir se deseja enviá-la.

## Tecnologias

- React 18
- Vite 6
- JavaScript (ES modules)
- CSS responsivo
- [Lucide React](https://lucide.dev/) para ícones
- Google Fonts: DM Sans e Space Grotesk

## Requisitos

- Node.js LTS
- npm

## Executar localmente

1. Clone ou baixe este repositório.
2. No terminal, acesse a pasta do projeto.
3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço informado pelo Vite. Normalmente é `http://localhost:5173/`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Gera a versão de produção na pasta `dist/`. |
| `npm run preview` | Serve localmente a versão de produção gerada em `dist/`. |

Para verificar a versão de produção localmente:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
sergio-portfolio/
├── index.html             # HTML inicial, título e metadados
├── package.json           # Dependências e comandos npm
├── src/
│   ├── App.jsx            # Seções, conteúdo, navegação e interação do formulário
│   ├── LiveTech.jsx       # Clima, cotações, conversão e atividade do GitHub
│   ├── live-tech.css      # Estilos responsivos do dashboard LIVE TECH
│   ├── enhancements.css   # Estilos responsivos e componentes adicionais
│   ├── index.css          # Estilos base e identidade visual
│   └── main.jsx           # Inicialização do React
├── public/
│   ├── favicon.svg        # Ícone do site
│   ├── robots.txt         # Regras de rastreamento e endereço do sitemap
│   ├── sitemap.xml        # URL pública para indexação
│   └── social-share.png   # Capa Open Graph/Twitter (1200 × 630)
└── dist/                  # Arquivos gerados pelo build (criada pelo Vite)
```

## Personalização antes de publicar

### Dados do GitHub

A seção LIVE TECH consulta endpoints públicos do GitHub para exibir o total de repositórios públicos, seguidores e os três repositórios atualizados mais recentemente. Não é necessário configurar token; o painel atualiza a cada 15 minutos. O usuário do perfil pode ser alterado pela constante `githubUsername` em `src/LiveTech.jsx`.

1. **WhatsApp:** em `src/App.jsx`, atualize `whatsappNumber` com o número correto, incluindo código do país e DDD, apenas com dígitos. Exemplo: `5511999999999`.
2. **Redes sociais:** atualize os links do GitHub e LinkedIn no componente `Footer`, em `src/App.jsx`.
3. **Projetos:** edite a lista `projects` em `src/App.jsx`. Troque conceitos demonstrativos por projetos reais e mantenha clara a distinção entre projetos próprios, demonstrações e trabalhos para clientes.
4. **Serviços:** revise a lista `services` para refletir o que você oferece e consegue entregar.
5. **Tecnologias e integrações:** revise `projectStack` e `projectIntegrations` em `src/App.jsx` para apresentar somente ferramentas e serviços que você está preparado para utilizar. Integrações específicas devem ser acordadas para cada projeto.
6. **Conteúdo e contatos:** revise apresentação, perguntas frequentes, textos de contato e informações pessoais.
7. **SEO e compartilhamento:** mantenha o domínio público atualizado em `index.html`, `public/robots.txt` e `public/sitemap.xml`. A imagem Open Graph/Twitter fica em `public/social-share.png` e deve estar disponível por uma URL pública HTTPS absoluta. Atualize o título, a descrição, os perfis sociais e os dados estruturados quando suas informações mudarem.

## Publicação

O comando `npm run build` gera os arquivos estáticos na pasta `dist/`. Publique o conteúdo dessa pasta em um serviço de hospedagem compatível com sites estáticos, como Vercel, Netlify ou GitHub Pages. Configure a hospedagem para servir `index.html` como página inicial.

Se publicar em um caminho diferente da raiz do domínio, confira a configuração `base` do Vite para que os caminhos dos assets correspondam ao endereço de publicação.

## Observações

- As fontes do Google Fonts são carregadas externamente; a disponibilidade das fontes depende de conexão com a internet.
- A seção LIVE TECH depende de Open-Meteo, CoinGecko, AwesomeAPI e GitHub; disponibilidade, limites e frequência de atualização são determinados por cada serviço. A cotação CoinGecko atualiza a cada 2 minutos, o clima a cada 10 minutos, o câmbio a cada 5 minutos e os dados do GitHub a cada 15 minutos.
- O formulário apenas abre uma mensagem pré-preenchida no WhatsApp. Não há backend, envio automático, armazenamento de contatos ou envio de e-mail implementado.
- Não há integração de pagamento ou validação de transações no site.
