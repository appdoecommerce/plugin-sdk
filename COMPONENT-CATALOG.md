# Catálogo de componentes, props e opções

> Gerado a partir dos arquivos ativos `plugins/*/props.ts` e `themes/*/props.ts`. Não edite este arquivo manualmente; rode `npm run docs:catalog`.

Cada tabela lista as interfaces, campos, tipos, títulos e anotações usadas para gerar os formulários. Os tipos e opções escritos em `props.ts` são a fonte de verdade.

## `plugins/instagram-feed/props.ts`

### `InstagramFeedItem`

Item retornado pelo feed do Instagram.

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `id` | `string` |  |  |
| `media_type` | `string` |  |  |
| `media_url` | `string` |  |  |
| `thumbnail_url` | `string` |  |  |
| `caption` | `string` |  |  |
| `permalink` | `string` |  |  |
| `timestamp` | `string` |  |  |

### `Props`

Props do plugin Instagram Feed.

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título do bloco | Título principal do bloco.; `@title Título do bloco`; `@description Texto principal exibido acima do feed. Use algo simples, como "Siga nossa loja no Instagram".`; `@default "Siga nossa loja no Instagram"` |
| `connectInstagram` | `string` | Conectar Instagram | Ação para conectar a conta do Instagram.; `@title Conectar Instagram`; `@description Clique para conectar a conta que será usada neste feed. Depois da conexão, os posts poderão ser sincronizados no painel.`; `@loaderType oauth`; `@loaderName connectInstagram` |
| `instagramConnected` | `boolean` | Instagram conectado | Situação atual da conexão com o Instagram.; `@title Instagram conectado`; `@description Mostra se a conta já foi conectada neste plugin.`; `@default false` |
| `instagramUsername` | `string` | Perfil conectado | Nome de usuário do perfil conectado.; `@title Perfil conectado`; `@description Nome de usuário da conta conectada. Esse campo é preenchido automaticamente após a conexão.`; `@default ""` |
| `instagramUserId` | `string` | ID do perfil | Identificador interno da conta conectada.; `@title ID do perfil`; `@description Código interno do perfil conectado. É preenchido automaticamente e normalmente não precisa ser alterado.`; `@default ""` |
| `formaDeExibicao` | `'grid' \| 'carrossel'` | Forma de exibição | Define se os posts serão mostrados em grade ou em carrossel.; `@title Forma de exibição`; `@description Escolha "grid" para mostrar vários posts lado a lado ou "carrossel" para mostrar em faixa horizontal com rolagem.`; `@default "grid"` |
| `larguraDoBloco` | `'container' \| 'full-width'` | Largura do bloco | Define se o bloco ocupa toda a largura disponível ou se respeita uma largura máxima.; `@title Largura do bloco`; `@description Use "full-width" para ocupar toda a área disponível. Use "container" para limitar a largura e manter o bloco mais centralizado.`; `@default "container"` |
| `larguraMaximaContainerPx` | `number` | Largura máxima do bloco | Largura máxima do bloco quando a opção "container" estiver selecionada.; `@title Largura máxima do bloco`; `@description Informe a largura máxima em pixels. Exemplo: 1200 deixa o feed mais largo; 900 deixa o conteúdo mais compacto.`; `@TJS-type integer`; `@minimum 320`; `@maximum 2400`; `@default 1200` |
| `quantidadePostsDesktop` | `number` | Posts por linha no desktop | Quantidade de posts visíveis por linha no desktop.; `@title Posts por linha no desktop`; `@description No modo grid, define quantas colunas aparecem. No carrossel, define quantos cards ficam visíveis por vez em telas maiores.`; `@TJS-type integer`; `@minimum 1`; `@maximum 6`; `@default 4` |
| `quantidadePostsMobile` | `number` | Posts por linha no celular | Quantidade de posts visíveis por linha no celular.; `@title Posts por linha no celular`; `@description No modo grid, define quantas colunas aparecem no celular. No carrossel, define quantos cards ficam visíveis por vez em telas menores.`; `@TJS-type integer`; `@minimum 1`; `@maximum 3`; `@default 1` |
| `espacamentoEntrePostsPx` | `number` | Espaçamento entre os posts | Espaço entre um post e outro.; `@title Espaçamento entre os posts`; `@description Ajuste a distância entre os cards do feed. Valores menores deixam os posts mais juntos; valores maiores deixam mais respiro visual.`; `@TJS-type integer`; `@minimum 0`; `@maximum 48`; `@default 12` |
| `arredondamentoDosCardsPx` | `number` | Arredondamento dos cards | Arredondamento das imagens e cards.; `@title Arredondamento dos cards`; `@description Controle o quanto os cantos dos posts ficam arredondados. Use 0 para cantos retos.`; `@TJS-type integer`; `@minimum 0`; `@maximum 48`; `@default 12` |
| `exibirEtiquetaTipoMidia` | `boolean` | Exibir etiqueta do post | Mostra ou esconde a etiqueta com o tipo do conteúdo.; `@title Exibir etiqueta do post`; `@description Ative para mostrar uma pequena etiqueta como FOTO, VÍDEO ou CARROSSEL em cima do post.`; `@default true` |


## `plugins/product-tabs/props.ts`

### `Tab`

Tab item interface

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `nome` | `string` | Nome da Aba | Tab name; `@title Nome da Aba`; `@description Nome/título da aba` |
| `texto` | `string` | Conteúdo | Tab content; `@title Conteúdo`; `@description Texto/HTML do conteúdo da aba` |

### `Product`

Product interface

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `url` | `string` | URL do Produto | Product URL pathname; `@title URL do Produto`; `@description Caminho do produto (ex: /produto-teste)`; `@default "/produto-teste"` |
| `abas` | `Tab[]` | Abas | Product tabs; `@title Abas`; `@description Lista de abas do produto` |

### `ColorConfig`

Color configuration interface

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `corDoFundo` | `string` | Cor do Fundo | Background color; `@title Cor do Fundo`; `@description Cor de fundo das abas`; `@format color`; `@default "#f5f5f5"` |
| `corDoTexto` | `string` | Cor do Texto | Text color; `@title Cor do Texto`; `@description Cor do texto das abas`; `@format color`; `@default "#333333"` |
| `corDaBorda` | `string` | Cor da Borda | Border color; `@title Cor da Borda`; `@description Cor da borda das abas`; `@format color`; `@default "#dddddd"` |
| `corDoFundoAtivo` | `string` | Cor do Fundo Ativo | Active background color; `@title Cor do Fundo Ativo`; `@description Cor de fundo da aba ativa`; `@format color`; `@default "#007bff"` |
| `corDoTextoAtivo` | `string` | Cor do Texto Ativo | Active text color; `@title Cor do Texto Ativo`; `@description Cor do texto da aba ativa`; `@format color`; `@default "#ffffff"` |
| `corDoIcone` | `string` | Cor do Ícone | Icon color; `@title Cor do Ícone`; `@description Cor dos ícones das abas`; `@format color`; `@default "#666666"` |
| `corDoIconeAtivo` | `string` | Cor do Ícone Ativo | Active icon color; `@title Cor do Ícone Ativo`; `@description Cor do ícone da aba ativa`; `@format color`; `@default "#ffffff"` |

### `InsertionConfig`

Insertion configuration interface

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `classe` | `string` | Classe do Elemento | Target CSS selector; `@title Classe do Elemento`; `@description Classe CSS do elemento onde o plugin será inserido`; `@default ".product-details"` |
| `posicao` | `"beforebegin" \| "afterbegin" \| "beforeend" \| "afterend"` | Posição de Inserção | Insertion position; `@title Posição de Inserção`; `@description Posição relativa ao elemento selecionado`; `@default "beforeend"` |

### `Props`

Props interface for product-tabs plugin

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `ativar` | `boolean` | Ativar | Enable or disable the component; `@title Ativar`; `@description Ativar ou desativar o componente`; `@default true` |
| `insercao` | `InsertionConfig` | Configuração de Inserção | Insertion configuration; `@title Configuração de Inserção`; `@description Define onde o plugin será inserido na página` |
| `cores` | `ColorConfig` | Configurações de Cores | Color configuration; `@title Configurações de Cores`; `@description Configurações de cores do componente` |
| `produtos` | `Product[]` | Produtos | Products list; `@title Produtos`; `@description Lista de produtos com suas respectivas abas` |


## `plugins/purchase-limits/props.ts`

### `ProductLimit`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `productCode` | `string` | Código do produto | `@title Código do produto`; `@description Código do produto usado para associar as regras aos SKUs.` |
| `limit` | `number` | Limite de compra | `@title Limite de compra`; `@description Quantidade máxima permitida por SKU durante 24 horas.`; `@minimum 1` |
| `stockReserve` | `number` | Reserva mínima de estoque | `@title Reserva mínima de estoque`; `@description Bloqueia a compra quando o estoque disponível for menor ou igual a este valor.`; `@minimum 0` |

### `Props`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar limites de compra | `@title Ativar limites de compra`; `@description Aplica as regras na página do produto e no carrinho.` |
| `products` | `ProductLimit[]` | Regras por produto | `@title Regras por produto`; `@description Cadastre os limites de compra e a reserva de estoque de cada produto.` |


## `plugins/reviews/props.ts`

### `Review`

Review item interface

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `autor` | `string` | Autor | Author name; `@title Autor`; `@description Nome do autor da avaliação` |
| `nota` | `number` | Nota | Rating score; `@title Nota`; `@description Nota da avaliação (0-5)`; `@TJS-type integer`; `@minimum 0`; `@maximum 5` |
| `texto` | `string` | Texto | Review text content; `@title Texto`; `@description Conteúdo da avaliação` |
| `imagem` | `string` | Imagem | Review image URL; `@title Imagem`; `@description URL da imagem (opcional)`; `@format imagepicker` |
| `data` | `string` | Data | Review date; `@title Data`; `@description Data da avaliação (opcional)`; `@format date` |

### `Props`

Props interface for reviews plugin

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `titulo` | `string` | Título | Component title; `@title Título`; `@description Título do componente`; `@default "Avaliações"` |
| `descricao` | `string` | Descrição | Component description; `@title Descrição`; `@description Descrição do componente` |
| `formaDeExibicao` | `"carrossel" \| "grid"` | Forma de Exibição | Display mode; `@title Forma de Exibição`; `@description Como as avaliações serão exibidas`; `@default "grid"` |
| `quantidadeItensDesktop` | `number` | Quantidade de Itens (Desktop) | Number of items on desktop; `@title Quantidade de Itens (Desktop)`; `@description Quantidade de itens a exibir no desktop`; `@TJS-type integer`; `@minimum 1`; `@default 3` |
| `quantidadeItensMobile` | `number` | Quantidade de Itens (Mobile) | Number of items on mobile; `@title Quantidade de Itens (Mobile)`; `@description Quantidade de itens a exibir no mobile`; `@TJS-type integer`; `@minimum 1`; `@default 1` |
| `corDoTexto` | `string` | Cor do Texto | Text color; `@title Cor do Texto`; `@description Cor do texto do componente`; `@format color`; `@default "#000000"` |
| `corDoFundo` | `string` | Cor do Fundo | Background color; `@title Cor do Fundo`; `@description Cor de fundo do componente`; `@format color`; `@default "#ffffff"` |
| `exibirImagens` | `boolean` | Exibir Imagens | Show images; `@title Exibir Imagens`; `@description Mostrar imagens nas avaliações`; `@default true` |
| `reviews` | `Review[]` | Avaliações | List of reviews; `@title Avaliações`; `@description Lista de avaliações a exibir` |


## `plugins/youtube-embed/props.ts`

### `Props`

Props interface for youtube-embed plugin

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `isActive` | `boolean` | Is Active | Enable or disable the component; `@title Is Active`; `@description Show or hide the component`; `@default true` |
| `videoURL` | `string` | YouTube Video URL | YouTube video URL to embed; `@title YouTube Video URL`; `@description The URL of the YouTube video to embed` |
| `title` | `string` | Component Title | Title of the component; `@title Component Title`; `@description The main title displayed in the component`; `@default "YouTube Embed"` |
| `width` | `number` | Video Width | Width of the embedded video; `@title Video Width`; `@description The width of the embedded YouTube video (in pixels)`; `@default 560` |
| `height` | `number` | Video Height | Height of the embedded video; `@title Video Height`; `@description The height of the embedded YouTube video (in pixels)`; `@default 315` |


## `themes/direct-sports/props.ts`

### `QuantidadePorTela`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `desktop` | `number` | Computador | `@title Computador`; `@description Quantos itens aparecem por vez em telas grandes.` |
| `tablet` | `number` | Tablet | `@title Tablet`; `@description Quantos itens aparecem por vez em tablets.` |
| `mobile` | `number` | Celular | `@title Celular`; `@description Quantos itens aparecem por vez em celulares.` |

### `LinkComIcone`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `path` | `string` | Endereço da página | `@title Endereço da página`; `@description Informe o caminho da categoria, como /acessorios.` |
| `icon` | `string` | Imagem do ícone | `@title Imagem do ícone`; `@description Escolha ou informe a URL da imagem que acompanha o link.`; `@format imagepicker` |

### `Cabecalho`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ content: { /** @title Links com ícones do menu @description Configure os links ilustrados exibidos no menu da loja. */ menu_icon_links: LinkComIcone[]; }; }` |  |  |

### `Vitrines`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ content: { /** @title Itens por tela @description Quantidade de produtos visíveis em cada tamanho de tela. */ slidesPerView: QuantidadePorTela; /** @title Repetir carrossel @description Faz a vitrine voltar ao primeiro produto depois do último. */ loop: boolean; /** @title Espaço entre produtos @description Distância entre os cards, em rem. */ gapRem: number; /** @title Tamanho das imagens @description Largura usada para carregar as imagens dos produtos, em pixels. */ imageSize: number; /** @title Desconto no Pix @description Percentual de desconto informado nos cards quando aplicável. Use 0 para não exibir desconto. */ pixDiscountPercent: number; /** @title Exibir setas @description Mostra os controles para avançar e voltar na vitrine. */ showArrows: boolean; /** @title Exibir indicadores @description Mostra os pontos de posição do carrossel. */ showDots: boolean; /** @title Permitir favoritos @description Mostra o botão para salvar produtos nos cards. */ showFavorites: boolean; /** @title Exibir botão de compra @description Mostra uma ação de compra nos cards dos produtos. */ showBuyButton: boolean; }; }` |  |  |

### `GaleriaDoProduto`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ content: { /** @title Exibir indicadores @description Mostra pontos para indicar a posição das imagens na galeria do produto. */ showDots: boolean; }; }` |  |  |

### `Beneficio`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `icon` | `IconeBeneficio` | Ícone | `@title Ícone`; `@description Escolha o símbolo que melhor representa este benefício.` |
| `title` | `string` | Título | `@title Título`; `@description Texto curto em destaque, como Frete grátis.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Explique brevemente a vantagem para quem compra.` |

### `NavegacaoCarrossel`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `arrows` | `boolean` | Exibir setas | `@title Exibir setas`; `@description Mostra botões para avançar e voltar.` |
| `dots` | `boolean` | Exibir pontos | `@title Exibir pontos`; `@description Mostra indicadores de posição abaixo do carrossel.` |

### `TrocaAutomatica`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar troca automática | `@title Ativar troca automática`; `@description Faz os itens avançarem sem interação da pessoa.` |
| `speed` | `number` | Intervalo da troca | `@title Intervalo da troca`; `@description Tempo em milissegundos entre os avanços.` |

### `ConteudoStripe`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Texto principal exibido na faixa.` |
| `subtitle` | `string` | Complemento | `@title Complemento`; `@description Texto complementar exibido ao lado do título.` |
| `icon` | `IconeStripe` | Ícone | `@title Ícone`; `@description Escolha um símbolo registrado no sprites.liquid.` |
| `url` | `string` | Link | `@title Link`; `@description Destino opcional ao clicar na faixa.` |

### `EstiloStripe`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `Cor` | Fundo da faixa | `@title Fundo da faixa`; `@format color` |
| `titleColor` | `Cor` | Cor do título | `@title Cor do título`; `@format color` |
| `subtitleColor` | `Cor` | Cor do complemento | `@title Cor do complemento`; `@format color` |
| `iconColor` | `Cor` | Cor do ícone | `@title Cor do ícone`; `@format color` |

### `FaixaStripe`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ /** @title Exibir faixa @description Ative ou oculte a mensagem promocional do topo da loja. */ enabled: boolean; /** @title Conteúdo @description Edite a mensagem, o ícone e o link da faixa. */ content: ConteudoStripe; /** @title Cores @description Personalize as cores da faixa e do ícone. */ style: EstiloStripe; }` |  |  |

### `BarraDeBeneficios`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ content: { /** @title Benefícios da loja @description Adicione os benefícios exibidos na faixa, com ícone, título e descrição. */ benefits: Beneficio[]; }; style: { /** @title Fundo da faixa @format color */ backgroundColor: Cor; /** @title Texto da faixa @format color */ textColor: Cor; /** @title Cor do título @format color */ titleColor: Cor; /** @title Cor da descrição @format color */ descriptionColor: Cor; /** @title Cor dos ícones @format color */ iconColor: Cor; /** @title Cor das divisórias @format color */ separatorColor: Cor; /** @title Tamanho do texto @description Informe uma medida como 14px ou 0.875rem. */ fontSize: Medida; /** @title Altura da faixa @description Informe uma medida como 70px ou 4.375rem. */ height: Medida; }; layout: { /** @title Largura do conteúdo @description Em “boxed”, o conteúdo fica centralizado em uma área limitada. Em “layout”, usa a largura disponível. */ widthMode: "boxed" \| "layout"; /** @title Exibição @description Escolha entre uma faixa fixa e um carrossel. */ type: "grid" \| "carousel"; /** @title Itens por tela @description Quantos benefícios aparecem por vez em cada dispositivo. */ slidesPerView: QuantidadePorTela; /** @title Espaço entre itens @description Distância em pixels entre os benefícios. */ spaceBetween: number; /** @title Repetir carrossel @description Faz o carrossel voltar ao primeiro item depois do último. */ loop: boolean; /** @title Controles do carrossel @description Escolha se as setas e os indicadores serão exibidos. */ navigation: NavegacaoCarrossel; /** @title Troca automática @description Configure se o carrossel avança sozinho e o intervalo entre os avanços. */ autoplay: TrocaAutomatica; }; }` |  |  |

### `ComprePorMarca`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ content: { /** @title Título da seção @description Texto exibido acima das marcas. */ title: string; }; style: { /** @title Fundo da seção @format color */ backgroundColor: Cor; /** @title Texto da seção @format color */ textColor: Cor; /** @title Cor do título @format color */ titleColor: Cor; }; layout: { /** @title Avanço por interação @description Quantas marcas avançam quando a pessoa usa as setas. */ slidesToScroll: number; /** @title Marcas por tela @description Quantas marcas aparecem por vez em cada dispositivo. */ slidesPerView: QuantidadePorTela; /** @title Repetir carrossel @description Faz a lista voltar à primeira marca depois da última. */ loop: boolean; /** @title Controles do carrossel @description Escolha se as setas e os indicadores serão exibidos. */ navigation: NavegacaoCarrossel; /** @title Troca automática @description Configure se o carrossel avança sozinho e o intervalo entre os avanços. */ autoplay: TrocaAutomatica; }; }` |  |  |

### `Horario`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `day` | `string` | Dia ou período | `@title Dia ou período`; `@description Exemplo: Segunda a sexta-feira.` |
| `time` | `string` | Horário | `@title Horário`; `@description Exemplo: 09:00 às 17:30.` |

### `HorariosDeAtendimento`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ /** @title Exibir horários de atendimento @description Mostra ou oculta os horários no rodapé. */ enabled: boolean; content: { /** @title Título @description Título exibido junto aos horários. */ title: string; /** @title Dias e horários @description Cadastre os dias e os horários em que a loja atende. */ hours: Horario[]; }; style: { /** @title Cor do texto @format color */ textColor: Cor; /** @title Cor do título @format color */ titleColor: Cor; }; }` |  |  |

### `AvaliacoesGoogle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ /** @title Exibir selo de avaliações do Google @description Mostra ou oculta a nota da loja fornecida pelo Google. */ enabled: boolean; content: { /** @title ID da loja no Google @description Informe o ID de comerciante fornecido pelo Google Customer Reviews. */ merchantId: string; /** @title Idioma do selo @description Use um código de idioma, como pt_BR. */ language: string; }; }` |  |  |

### `FormasDePagamento`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ content: { /** @title Como mostrar as formas de pagamento @description “Imagem” usa a arte cadastrada abaixo. “Cadastradas na loja” exibe as bandeiras configuradas na plataforma. */ paymentMethodMode: "image" \| "native"; /** @title Imagem das formas de pagamento @description Informe a URL ou escolha a imagem que mostra as bandeiras aceitas pela loja. @format imagepicker */ paymentMethodImageUrl: string; }; }` |  |  |

### `RedeSocial`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar este atalho | `@title Ativar este atalho`; `@description Mostra ou oculta o botão desta rede social.` |
| `url` | `string` | Link | `@title Link`; `@description Informe o endereço completo do perfil ou canal.` |
| `label` | `string` | Texto acessível | `@title Texto acessível`; `@description Descreve o destino do botão para leitores de tela.` |

### `RedesSociaisFlutuantes`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ /** @title Exibir atalhos de redes sociais @description Ativa ou oculta os botões flutuantes da loja. */ enabled: boolean; content: { /** @title Instagram @description Configure o botão que leva ao perfil da loja no Instagram. */ instagram: RedeSocial; /** @title WhatsApp @description Configure o botão que inicia uma conversa pelo WhatsApp. */ whatsapp: RedeSocial; }; position: { /** @title Lado da tela @description Escolha em qual lado da tela os botões ficarão fixos. */ side: "left" \| "right"; /** @title Distância da parte inferior @description Informe uma medida CSS, como 88px ou 6rem. */ bottom: Medida; }; }` |  |  |

### `GarantiaEstendidaProduto`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `productSku` | `string` | SKU do produto coberto | `@title SKU do produto coberto`; `@description Informe o código SKU do produto que poderá receber esta garantia.` |
| `warrantyVariationId` | `string` | ID da variação da garantia | `@title ID da variação da garantia`; `@description Informe o ID da variação do produto de garantia cadastrado na Loja Integrada.` |

### `GarantiaEstendida`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `{ /** @title Ativar garantia estendida @description Mostra ofertas de garantia para os produtos cadastrados no minicart. */ enabled: boolean; content: { /** @title Link dos termos @description Endereço da página com os termos e condições da garantia. */ termsUrl: string; /** @title Produtos com garantia @description Cadastre o SKU do produto e o ID da variação da garantia correspondente. */ options: GarantiaEstendidaProduto[]; }; }` |  |  |

### `ComponentesGlobais`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `stripe` | `FaixaStripe` | Faixa promocional | `@title Faixa promocional`; `@description Configure a mensagem animada exibida no topo das páginas.` |
| `header` | `Cabecalho` | Cabeçalho | `@title Cabeçalho`; `@description Configure os links ilustrados do menu.` |
| `shelves` | `Vitrines` | Vitrines de produtos | `@title Vitrines de produtos`; `@description Ajuste a quantidade de produtos, o espaçamento e os recursos dos cards.` |
| `productGallery` | `GaleriaDoProduto` | Galeria do produto | `@title Galeria do produto`; `@description Controle os indicadores das imagens na página do produto.` |
| `benefitsBar` | `BarraDeBeneficios` | Faixa de benefícios | `@title Faixa de benefícios`; `@description Configure os benefícios exibidos para quem visita a loja.` |
| `buyByBrands` | `ComprePorMarca` | Compre por marca | `@title Compre por marca`; `@description Ajuste o título e a apresentação do carrossel de marcas.` |
| `businessHours` | `HorariosDeAtendimento` | Horário de atendimento | `@title Horário de atendimento`; `@description Configure os horários mostrados no rodapé.` |
| `googleCustomerReviews` | `AvaliacoesGoogle` | Avaliações do Google | `@title Avaliações do Google`; `@description Configure o selo de avaliações do Google Customer Reviews.` |
| `paymentMethods` | `FormasDePagamento` | Formas de pagamento | `@title Formas de pagamento`; `@description Escolha como as bandeiras aceitas serão mostradas no rodapé.` |
| `floatingSocials` | `RedesSociaisFlutuantes` | Redes sociais flutuantes | `@title Redes sociais flutuantes`; `@description Configure os atalhos de Instagram e WhatsApp, seus links e sua posição na tela.` |
| `extendedWarranty` | `GarantiaEstendida` | Garantia estendida | `@title Garantia estendida`; `@description Configure quais produtos podem receber uma garantia adicional.` |

### `AparenciaDoTema`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `mode` | `"claro" \| "escuro"` | Fundo da loja | `@title Fundo da loja`; `@description Escolha se o fundo da loja será claro ou escuro.` |

### `CoresDoTema`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `pageBackground` | `Cor` | Fundo das páginas | `@title Fundo das páginas`; `@description Escolha a cor que aparece atrás do conteúdo da loja.`; `@format color` |
| `surface` | `Cor` | Fundo dos cartões e janelas | `@title Fundo dos cartões e janelas`; `@description Escolha a cor dos cartões, menus, janelas e campos.`; `@format color` |
| `surfaceMuted` | `Cor` | Fundo de áreas secundárias | `@title Fundo de áreas secundárias`; `@description Escolha a cor de fundos suaves, seleções e áreas de apoio.`; `@format color` |
| `text` | `Cor` | Texto principal | `@title Texto principal`; `@description Escolha a cor de títulos e textos mais importantes.`; `@format color` |
| `textMuted` | `Cor` | Texto auxiliar | `@title Texto auxiliar`; `@description Escolha a cor de legendas, descrições e informações complementares.`; `@format color` |
| `border` | `Cor` | Bordas e divisórias | `@title Bordas e divisórias`; `@description Escolha a cor das bordas e linhas que separam as áreas.`; `@format color` |
| `pageBackgroundDark` | `Cor` | Fundo das páginas no modo escuro | `@title Fundo das páginas no modo escuro`; `@description Escolha a cor atrás do conteúdo quando a loja estiver no modo escuro.`; `@format color` |
| `surfaceDark` | `Cor` | Fundo dos cartões no modo escuro | `@title Fundo dos cartões no modo escuro`; `@description Escolha a cor dos cartões, menus, janelas e campos no modo escuro.`; `@format color` |
| `surfaceMutedDark` | `Cor` | Fundo das áreas secundárias no modo escuro | `@title Fundo das áreas secundárias no modo escuro`; `@description Escolha a cor das áreas de apoio e seleções no modo escuro.`; `@format color` |
| `textDark` | `Cor` | Texto principal no modo escuro | `@title Texto principal no modo escuro`; `@description Escolha a cor dos títulos e textos mais importantes no modo escuro.`; `@format color` |
| `textMutedDark` | `Cor` | Texto auxiliar no modo escuro | `@title Texto auxiliar no modo escuro`; `@description Escolha a cor das legendas e informações complementares no modo escuro.`; `@format color` |
| `borderDark` | `Cor` | Bordas e divisórias no modo escuro | `@title Bordas e divisórias no modo escuro`; `@description Escolha a cor das bordas e linhas que separam áreas no modo escuro.`; `@format color` |
| `csOfsT` | `Cor` | Texto das ofertas | `@title Texto das ofertas`; `@description Escolha a cor de texto das ofertas na loja.` |
| `csOfs` | `Cor` | Fundo das ofertas | `@title Fundo das ofertas`; `@description Escolha a cor de fundo das ofertas na loja.` |
| `cOfsP2T` | `Cor` | Texto da oferta secundária | `@title Texto da oferta secundária`; `@description Escolha a cor de texto da oferta secundária na loja.` |
| `cOfsP2` | `Cor` | Fundo da oferta secundária | `@title Fundo da oferta secundária`; `@description Escolha a cor de fundo da oferta secundária na loja.` |
| `cOfsPT` | `Cor` | Texto das ofertas promocionais | `@title Texto das ofertas promocionais`; `@description Escolha a cor de texto das ofertas promocionais na loja.` |
| `cOfsP` | `Cor` | Fundo das ofertas promocionais | `@title Fundo das ofertas promocionais`; `@description Escolha a cor de fundo das ofertas promocionais na loja.` |
| `cOfsVT` | `Cor` | Texto da vitrine de ofertas | `@title Texto da vitrine de ofertas`; `@description Escolha a cor de texto da vitrine de ofertas na loja.` |
| `cOfsV` | `Cor` | Fundo da vitrine de ofertas | `@title Fundo da vitrine de ofertas`; `@description Escolha a cor de fundo da vitrine de ofertas na loja.` |
| `cOfsMS` | `Cor` | Texto das mensagens de oferta | `@title Texto das mensagens de oferta`; `@description Escolha a cor de texto das mensagens de oferta na loja.` |
| `cOfsMT` | `Cor` | Texto complementar das mensagens de oferta | `@title Texto complementar das mensagens de oferta`; `@description Escolha a cor de texto complementar das mensagens de oferta na loja.` |
| `cOfsM` | `Cor` | Fundo das mensagens de oferta | `@title Fundo das mensagens de oferta`; `@description Escolha a cor de fundo das mensagens de oferta na loja.` |
| `csCorPrincipal` | `Cor` | Cor principal dos componentes | `@title Cor principal dos componentes`; `@description Escolha a cor de cor principal dos componentes na loja.` |
| `csBotoes` | `Cor` | Fundo dos botões | `@title Fundo dos botões`; `@description Escolha a cor de fundo dos botões na loja.` |
| `csSuporte` | `Cor` | Cor de suporte | `@title Cor de suporte`; `@description Escolha a cor de cor de suporte na loja.` |
| `csSuporteIcone` | `Cor` | Ícones de suporte | `@title Ícones de suporte`; `@description Escolha a cor de ícones de suporte na loja.` |
| `csInfoDestaque` | `Cor` | Fundo das informações em destaque | `@title Fundo das informações em destaque`; `@description Escolha a cor de fundo das informações em destaque na loja.` |
| `csInfoDestaqueTxt` | `Cor` | Texto das informações em destaque | `@title Texto das informações em destaque`; `@description Escolha a cor de texto das informações em destaque na loja.` |
| `csCab` | `Cor` | Fundo do cabeçalho | `@title Fundo do cabeçalho`; `@description Escolha a cor de fundo do cabeçalho na loja.` |
| `csCabTxt` | `Cor` | Texto do cabeçalho | `@title Texto do cabeçalho`; `@description Escolha a cor de texto do cabeçalho na loja.` |
| `csBusca` | `Cor` | Fundo da busca | `@title Fundo da busca`; `@description Escolha a cor de fundo da busca na loja.` |
| `csBuscaTxt` | `Cor` | Texto da busca | `@title Texto da busca`; `@description Escolha a cor de texto da busca na loja.` |
| `csCarrinhoqtd` | `Cor` | Fundo da quantidade do carrinho | `@title Fundo da quantidade do carrinho`; `@description Escolha a cor de fundo da quantidade do carrinho na loja.` |
| `csCarrinhoqtdn` | `Cor` | Texto da quantidade do carrinho | `@title Texto da quantidade do carrinho`; `@description Escolha a cor de texto da quantidade do carrinho na loja.` |
| `csMenu` | `Cor` | Fundo do menu | `@title Fundo do menu`; `@description Escolha a cor de fundo do menu na loja.` |
| `csMenuTxt` | `Cor` | Texto do menu | `@title Texto do menu`; `@description Escolha a cor de texto do menu na loja.` |
| `csTodasCategorias` | `Cor` | Fundo de todas as categorias | `@title Fundo de todas as categorias`; `@description Escolha a cor de fundo de todas as categorias na loja.` |
| `csBandeiraDesconto` | `Cor` | Fundo da bandeira de desconto | `@title Fundo da bandeira de desconto`; `@description Escolha a cor de fundo da bandeira de desconto na loja.` |
| `csBp1` | `Cor` | Cor de destaque das ofertas | `@title Cor de destaque das ofertas`; `@description Escolha a cor de cor de destaque das ofertas na loja.` |
| `csBp2` | `Cor` | Cor de destaque dos botões | `@title Cor de destaque dos botões`; `@description Escolha a cor de cor de destaque dos botões na loja.` |
| `csBp3` | `Cor` | Cor de destaque auxiliar | `@title Cor de destaque auxiliar`; `@description Escolha a cor de cor de destaque auxiliar na loja.` |
| `cFundo` | `Cor` | Fundo da página | `@title Fundo da página`; `@description Escolha a cor de fundo da página na loja.` |
| `cBotoes` | `Cor` | Fundo dos botões | `@title Fundo dos botões`; `@description Escolha a cor de fundo dos botões na loja.` |
| `cBotoesTxt` | `Cor` | Texto dos botões | `@title Texto dos botões`; `@description Escolha a cor de texto dos botões na loja.` |
| `cTitulos` | `Cor` | Títulos e textos principais | `@title Títulos e textos principais`; `@description Escolha a cor de títulos e textos principais na loja.` |
| `cAlerta` | `Cor` | Avisos | `@title Avisos`; `@description Escolha a cor de avisos na loja.` |
| `cdP` | `Cor` | Preço com desconto | `@title Preço com desconto`; `@description Escolha a cor de preço com desconto na loja.` |
| `cSuporte` | `Cor` | Cor de suporte | `@title Cor de suporte`; `@description Escolha a cor de cor de suporte na loja.` |
| `cSuporteIcone` | `Cor` | Ícones de suporte | `@title Ícones de suporte`; `@description Escolha a cor de ícones de suporte na loja.` |
| `cBarra` | `Cor` | Fundo da barra superior | `@title Fundo da barra superior`; `@description Escolha a cor de fundo da barra superior na loja.` |
| `cBarraTxt` | `Cor` | Texto da barra superior | `@title Texto da barra superior`; `@description Escolha a cor de texto da barra superior na loja.` |
| `cInfoDestaque` | `Cor` | Fundo das informações em destaque | `@title Fundo das informações em destaque`; `@description Escolha a cor de fundo das informações em destaque na loja.` |
| `cInfoDestaqueIcone` | `Cor` | Ícones das informações em destaque | `@title Ícones das informações em destaque`; `@description Escolha a cor de ícones das informações em destaque na loja.` |
| `cInfoDestaqueTxt` | `Cor` | Texto das informações em destaque | `@title Texto das informações em destaque`; `@description Escolha a cor de texto das informações em destaque na loja.` |
| `cCab` | `Cor` | Fundo do cabeçalho | `@title Fundo do cabeçalho`; `@description Escolha a cor de fundo do cabeçalho na loja.` |
| `cCabIcones` | `Cor` | Ícones do cabeçalho | `@title Ícones do cabeçalho`; `@description Escolha a cor de ícones do cabeçalho na loja.` |
| `cCabTxt` | `Cor` | Texto do cabeçalho | `@title Texto do cabeçalho`; `@description Escolha a cor de texto do cabeçalho na loja.` |
| `cBusca` | `Cor` | Fundo da busca | `@title Fundo da busca`; `@description Escolha a cor de fundo da busca na loja.` |
| `cBuscaTxt` | `Cor` | Texto da busca | `@title Texto da busca`; `@description Escolha a cor de texto da busca na loja.` |
| `cCarrinhoqtd` | `Cor` | Fundo da quantidade do carrinho | `@title Fundo da quantidade do carrinho`; `@description Escolha a cor de fundo da quantidade do carrinho na loja.` |
| `cCarrinhoqtdn` | `Cor` | Texto da quantidade do carrinho | `@title Texto da quantidade do carrinho`; `@description Escolha a cor de texto da quantidade do carrinho na loja.` |
| `cMenu` | `Cor` | Fundo do menu | `@title Fundo do menu`; `@description Escolha a cor de fundo do menu na loja.` |
| `cMenuTxt` | `Cor` | Texto do menu | `@title Texto do menu`; `@description Escolha a cor de texto do menu na loja.` |
| `cTodasCategoriasIcone` | `Cor` | Ícone de todas as categorias | `@title Ícone de todas as categorias`; `@description Escolha a cor de ícone de todas as categorias na loja.` |
| `cTodasCategoriasTxt` | `Cor` | Texto de todas as categorias | `@title Texto de todas as categorias`; `@description Escolha a cor de texto de todas as categorias na loja.` |
| `cBannerF` | `Cor` | Fundo dos banners | `@title Fundo dos banners`; `@description Escolha a cor de fundo dos banners na loja.` |
| `cBannerN` | `Cor` | Fundo do banner secundário | `@title Fundo do banner secundário`; `@description Escolha a cor de fundo do banner secundário na loja.` |
| `cBannerP` | `Cor` | Fundo do banner promocional | `@title Fundo do banner promocional`; `@description Escolha a cor de fundo do banner promocional na loja.` |
| `cBannerB` | `Cor` | Fundo do botão dos banners | `@title Fundo do botão dos banners`; `@description Escolha a cor de fundo do botão dos banners na loja.` |
| `cBannerBTxt` | `Cor` | Texto do botão dos banners | `@title Texto do botão dos banners`; `@description Escolha a cor de texto do botão dos banners na loja.` |
| `cTarja` | `Cor` | Fundo das tarjas | `@title Fundo das tarjas`; `@description Escolha a cor de fundo das tarjas na loja.` |
| `cTarjaIcone` | `Cor` | Ícones das tarjas | `@title Ícones das tarjas`; `@description Escolha a cor de ícones das tarjas na loja.` |
| `cTarjaTxt` | `Cor` | Texto das tarjas | `@title Texto das tarjas`; `@description Escolha a cor de texto das tarjas na loja.` |
| `cTarjaSub` | `Cor` | Texto complementar das tarjas | `@title Texto complementar das tarjas`; `@description Escolha a cor de texto complementar das tarjas na loja.` |
| `cPreco` | `Cor` | Preço | `@title Preço`; `@description Escolha a cor de preço na loja.` |
| `cPix` | `Cor` | Fundo das informações de Pix | `@title Fundo das informações de Pix`; `@description Escolha a cor de fundo das informações de pix na loja.` |
| `cPixIcone` | `Cor` | Ícone de Pix | `@title Ícone de Pix`; `@description Escolha a cor de ícone de pix na loja.` |
| `cPixTxt` | `Cor` | Texto das informações de Pix | `@title Texto das informações de Pix`; `@description Escolha a cor de texto das informações de pix na loja.` |
| `cBotaoWP` | `Cor` | Fundo do botão de WhatsApp | `@title Fundo do botão de WhatsApp`; `@description Escolha a cor de fundo do botão de whatsapp na loja.` |
| `cBotaoWPTxt` | `Cor` | Texto do botão de WhatsApp | `@title Texto do botão de WhatsApp`; `@description Escolha a cor de texto do botão de whatsapp na loja.` |
| `cBotaoWPBorda` | `Cor` | Borda do botão de WhatsApp | `@title Borda do botão de WhatsApp`; `@description Escolha a cor de borda do botão de whatsapp na loja.` |
| `cBandeiraDesconto` | `Cor` | Fundo da bandeira de desconto | `@title Fundo da bandeira de desconto`; `@description Escolha a cor de fundo da bandeira de desconto na loja.` |
| `cBandeiraDescontoTxt` | `Cor` | Texto da bandeira de desconto | `@title Texto da bandeira de desconto`; `@description Escolha a cor de texto da bandeira de desconto na loja.` |
| `cBandeiraFrete` | `Cor` | Fundo da bandeira de frete grátis | `@title Fundo da bandeira de frete grátis`; `@description Escolha a cor de fundo da bandeira de frete grátis na loja.` |
| `cBandeiraFreteTxt` | `Cor` | Texto da bandeira de frete grátis | `@title Texto da bandeira de frete grátis`; `@description Escolha a cor de texto da bandeira de frete grátis na loja.` |
| `cBp1` | `Cor` | Fundo da primeira faixa promocional | `@title Fundo da primeira faixa promocional`; `@description Escolha a cor de fundo da primeira faixa promocional na loja.` |
| `cBp1Txt` | `Cor` | Texto da primeira faixa promocional | `@title Texto da primeira faixa promocional`; `@description Escolha a cor de texto da primeira faixa promocional na loja.` |
| `cBp2` | `Cor` | Fundo da segunda faixa promocional | `@title Fundo da segunda faixa promocional`; `@description Escolha a cor de fundo da segunda faixa promocional na loja.` |
| `cBp2Txt` | `Cor` | Texto da segunda faixa promocional | `@title Texto da segunda faixa promocional`; `@description Escolha a cor de texto da segunda faixa promocional na loja.` |
| `cBp3` | `Cor` | Fundo da terceira faixa promocional | `@title Fundo da terceira faixa promocional`; `@description Escolha a cor de fundo da terceira faixa promocional na loja.` |
| `cBp3Txt` | `Cor` | Texto da terceira faixa promocional | `@title Texto da terceira faixa promocional`; `@description Escolha a cor de texto da terceira faixa promocional na loja.` |
| `cVMarcas` | `Cor` | Fundo da vitrine de marcas | `@title Fundo da vitrine de marcas`; `@description Escolha a cor de fundo da vitrine de marcas na loja.` |
| `cVMarcasTxt` | `Cor` | Texto da vitrine de marcas | `@title Texto da vitrine de marcas`; `@description Escolha a cor de texto da vitrine de marcas na loja.` |
| `cVVideo` | `Cor` | Fundo da vitrine de vídeos | `@title Fundo da vitrine de vídeos`; `@description Escolha a cor de fundo da vitrine de vídeos na loja.` |
| `cVVideoTxt` | `Cor` | Texto da vitrine de vídeos | `@title Texto da vitrine de vídeos`; `@description Escolha a cor de texto da vitrine de vídeos na loja.` |
| `cVBlog` | `Cor` | Fundo da vitrine do blog | `@title Fundo da vitrine do blog`; `@description Escolha a cor de fundo da vitrine do blog na loja.` |
| `cVBlogTxt` | `Cor` | Texto da vitrine do blog | `@title Texto da vitrine do blog`; `@description Escolha a cor de texto da vitrine do blog na loja.` |
| `cVBlogD` | `Cor` | Destaque da vitrine do blog | `@title Destaque da vitrine do blog`; `@description Escolha a cor de destaque da vitrine do blog na loja.` |
| `cVDepoimentos` | `Cor` | Fundo da vitrine de depoimentos | `@title Fundo da vitrine de depoimentos`; `@description Escolha a cor de fundo da vitrine de depoimentos na loja.` |
| `cVDepoimentosTxt` | `Cor` | Texto da vitrine de depoimentos | `@title Texto da vitrine de depoimentos`; `@description Escolha a cor de texto da vitrine de depoimentos na loja.` |
| `cNewsletter` | `Cor` | Fundo da newsletter | `@title Fundo da newsletter`; `@description Escolha a cor de fundo da newsletter na loja.` |
| `cNewsletterTxt` | `Cor` | Texto da newsletter | `@title Texto da newsletter`; `@description Escolha a cor de texto da newsletter na loja.` |
| `cNewsletterCaixa` | `Cor` | Fundo do campo da newsletter | `@title Fundo do campo da newsletter`; `@description Escolha a cor de fundo do campo da newsletter na loja.` |
| `cNewsletterCaixaTxt` | `Cor` | Texto do campo da newsletter | `@title Texto do campo da newsletter`; `@description Escolha a cor de texto do campo da newsletter na loja.` |
| `cRodape` | `Cor` | Fundo do rodapé | `@title Fundo do rodapé`; `@description Escolha a cor de fundo do rodapé na loja.` |
| `cRodapeTxt` | `Cor` | Texto do rodapé | `@title Texto do rodapé`; `@description Escolha a cor de texto do rodapé na loja.` |
| `cRodapeRedes` | `Cor` | Fundo das redes sociais no rodapé | `@title Fundo das redes sociais no rodapé`; `@description Escolha a cor de fundo das redes sociais no rodapé na loja.` |
| `cRodapeRedesTxt` | `Cor` | Texto das redes sociais no rodapé | `@title Texto das redes sociais no rodapé`; `@description Escolha a cor de texto das redes sociais no rodapé na loja.` |
| `cRodapeInferior` | `Cor` | Fundo da faixa inferior do rodapé | `@title Fundo da faixa inferior do rodapé`; `@description Escolha a cor de fundo da faixa inferior do rodapé na loja.` |
| `cRodapeInferiorTxt` | `Cor` | Texto da faixa inferior do rodapé | `@title Texto da faixa inferior do rodapé`; `@description Escolha a cor de texto da faixa inferior do rodapé na loja.` |
| `cLancamento` | `Cor` | Bandeira de lançamento | `@title Bandeira de lançamento`; `@description Escolha a cor de bandeira de lançamento na loja.` |
| `cDesc` | `Cor` | Fundo da descrição do produto | `@title Fundo da descrição do produto`; `@description Escolha a cor de fundo da descrição do produto na loja.` |
| `cDescTxt` | `Cor` | Texto da descrição do produto | `@title Texto da descrição do produto`; `@description Escolha a cor de texto da descrição do produto na loja.` |

### `Tema`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `appearance` | `AparenciaDoTema` | Fundo da loja | `@title Fundo da loja`; `@description Escolha se o fundo da loja será claro ou escuro.` |
| `colors` | `CoresDoTema` | Paleta de cores | `@title Paleta de cores`; `@description Escolha as cores das páginas e dos componentes da loja.` |

### `Configuracoes`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `theme` | `Tema` | Tema | `@title Tema`; `@description Ajuste as cores da loja.` |

### `Paginas`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `home` | `Array<Record<string, unknown>>` | Páginas | `@title Páginas`; `@description Blocos das páginas do tema.`; `@uiHidden true` |

### `Props`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `globals` | `ComponentesGlobais` | Componentes globais | `@title Componentes globais`; `@description Configure os recursos disponíveis em diferentes áreas da loja.`; `@uiWidget component-manager`; `@uiOrder 10` |
| `settings` | `Configuracoes` | Configurações | `@title Configurações`; `@description Cores gerais da loja.`; `@uiOrder 20` |
| `pages` | `Paginas` | Páginas | `@title Páginas`; `@description Estrutura interna das páginas.`; `@uiHidden true`; `@uiOrder 30` |


## `themes/tema-flex/props.ts`

### `WidthLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `widthMode` | `WidthMode` | Modo de largura | `@title Modo de largura`; `@description "layout" usa o gutter padrão da loja, "boxed" limita a área a um conteúdo central e "full-bleed" permite sangria até as bordas quando o tema estiver em full-width-max.`; `@default "layout"` |

### `SlidesPerView`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `desktop` | `number` | Computador | `@title Computador`; `@description Quantidade de itens visíveis em telas grandes.` |
| `tablet` | `number` | Tablet | `@title Tablet`; `@description Quantidade de itens visíveis em tablets.` |
| `mobile` | `number` | Celular | `@title Celular`; `@description Quantidade de itens visíveis em celulares.` |

### `CarouselNavigation`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `arrows` | `boolean` | Exibir setas | `@title Exibir setas`; `@description Mostra os botões de avançar e voltar.` |
| `dots` | `boolean` | Exibir pontos | `@title Exibir pontos`; `@description Mostra os indicadores inferiores para trocar de página.` |

### `Autoplay`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar troca automática | `@title Ativar troca automática`; `@description Quando ativado, o carrossel avança sem que a pessoa clique.` |
| `speed` | `number` | Intervalo da troca | `@title Intervalo da troca`; `@description Tempo em milissegundos entre os avanços. Exemplo: 4000 equivale a 4 segundos.` |

### `CarouselLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `slidesPerView` | `SlidesPerView` | Itens visíveis | `@title Itens visíveis`; `@description Quantidade de itens mostrados em cada dispositivo.` |
| `spaceBetween` | `number \| CssValue` | Espaço entre itens | `@title Espaço entre itens`; `@description Informe um número em pixels, como 16, ou uma unidade CSS, como 0.5rem, 8px ou 1rem.` |
| `loop` | `boolean` | Repetir continuamente | `@title Repetir continuamente`; `@description Ao chegar ao último item, volta ao primeiro sem encerrar a navegação.` |
| `navigation` | `CarouselNavigation` | Navegação | `@title Navegação`; `@description Controles que aparecem no carrossel.` |
| `autoplay` | `Autoplay` | Movimento automático | `@title Movimento automático`; `@description Troca automática dos itens.` |

### `Cta`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Exibir botão | `@title Exibir botão`; `@description Ativa ou oculta a chamada para ação.` |
| `label` | `string` | Texto do botão | `@title Texto do botão`; `@description Texto que será exibido para a pessoa.` |
| `url` | `Url` | Link do botão | `@title Link do botão`; `@description Rota interna, como /promocoes, ou URL completa de destino.` |
| `newTab` | `boolean` | Abrir em nova aba | `@title Abrir em nova aba`; `@description Mantém a loja aberta ao abrir um destino externo.` |

### `ThemeColors`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `pageBackgroundColor` | `HexColor` | Fundo da página | `@title Fundo da página`; `@description Cor do canvas principal da loja.`; `@format color` |
| `pageTextColor` | `HexColor` | Texto da página | `@title Texto da página`; `@description Cor padrão dos textos fora de cards e painéis.`; `@format color` |
| `cardBackgroundColor` | `HexColor` | Fundo dos cards | `@title Fundo dos cards`; `@description Cor padrão dos cards de produto e conteúdo.`; `@format color` |
| `cardTextColor` | `HexColor` | Texto dos cards | `@title Texto dos cards`; `@description Cor aplicada localmente aos textos dentro dos cards.`; `@format color` |
| `borderColor` | `HexColor` | Cor das bordas | `@title Cor das bordas`; `@description Cor neutra usada nas bordas de superfícies e controles.`; `@format color` |
| `primaryActionColor` | `HexColor` | Cor da ação principal | `@title Cor da ação principal`; `@description Cor dos botões principais, como comprar e finalizar compra.`; `@format color` |
| `primaryActionTextColor` | `HexColor` | Texto da ação principal | `@title Texto da ação principal`; `@description Cor do texto e dos ícones sobre a ação principal.`; `@format color` |

### `SectionTitle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `textPosition` | `TextAlignment` | Alinhamento do título | `@title Alinhamento do título`; `@description "left" alinha à esquerda, "center" centraliza e "right" alinha à direita.` |
| `textSize` | `"xs" \| "sm" \| "base" \| "lg" \| "xl" \| "2xl" \| "3xl"` | Tamanho do título | `@title Tamanho do título`; `@description Escolha entre xs, sm, base, lg, xl, 2xl e 3xl.` |

### `ThemeMenuCategoryLimitConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar limite de categorias | `@title Ativar limite de categorias`; `@description Quando ativado, o menu desktop exibirá somente a quantidade definida abaixo. No mobile, todas as categorias continuam visíveis.`; `@default false` |
| `quantity` | `number` | Quantidade máxima de categorias | `@title Quantidade máxima de categorias`; `@description Define quantas categorias de primeiro nível aparecem no menu desktop quando o limite estiver ativo. O item "Todas as categorias", quando exibido, não entra nessa contagem.`; `@default 5` |

### `ThemeMegaMenuConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar mega menu nas categorias | `@title Ativar mega menu nas categorias`; `@description Quando ativado, categorias com subcategorias passam a abrir em mega menu no desktop. Categorias sem filhos continuam como links simples. No mobile, nada muda.`; `@default false` |

### `ThemeMenuConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `showAllCategories` | `boolean` | Exibir "Todas as categorias" | `@title Exibir "Todas as categorias"`; `@description Mostra ou oculta o item "Todas as categorias" na navegação desktop principal.`; `@default false` |
| `allCategoriesLabel` | `string` | Texto de todas as categorias | `@title Texto de todas as categorias`; `@description Define o texto exibido no primeiro item do menu desktop. Exemplos: "Todas as categorias", "Categorias" ou "Menu".`; `@default "Todas as categorias"` |
| `categoryLimit` | `ThemeMenuCategoryLimitConfig` | Limite de categorias | `@title Limite de categorias`; `@description Ativa a quantidade máxima de categorias exibidas no desktop.` |
| `megaMenu` | `ThemeMegaMenuConfig` | Mega menu | `@title Mega menu`; `@description Troca o dropdown simples por uma navegação em colunas quando houver subcategorias.` |

### `ThemeConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `layoutStyle` | `\| "default" \| "full-width" \| "full-width-max"` | Estilo geral da loja | `@title Estilo geral da loja`; `@description "default" mantém a estrutura original. "full-width" amplia as áreas visuais. "full-width-max" amplia o fundo, mas mantém o conteúdo confortável para leitura.` |
| `headerLayout` | `LayoutId` | Modelo do cabeçalho | `@title Modelo do cabeçalho`; `@description Escolha qual variação de cabeçalho será usada na loja.` |
| `footerLayout` | `LayoutId` | Modelo do rodapé | `@title Modelo do rodapé`; `@description Escolha qual variação de rodapé será usada na loja.` |
| `menu` | `ThemeMenuConfig` | Menu principal | `@title Menu principal`; `@description Configura o menu desktop compartilhado pelos três headers. O menu mobile continua completo.` |
| `sectionTitle` | `SectionTitle` | Títulos das seções | `@title Títulos das seções`; `@description Preset usado pelos títulos de vitrines e componentes compatíveis.` |
| `colors` | `ThemeColors` | Cores principais | `@title Cores principais`; `@description Cores da página, cards, bordas e ações globais.` |

### `HeaderStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo do header | `@title Fundo do header`; `@format color` |
| `textColor` | `HexColor` | Texto do header | `@title Texto do header`; `@format color` |
| `iconColor` | `HexColor` | Cor dos ícones | `@title Cor dos ícones`; `@format color` |
| `borderColor` | `HexColor` | Cor das bordas | `@title Cor das bordas`; `@format color` |
| `searchBackgroundColor` | `HexColor` | Fundo da busca | `@title Fundo da busca`; `@format color` |
| `searchTextColor` | `HexColor` | Texto da busca | `@title Texto da busca`; `@format color` |
| `searchBorderColor` | `HexColor` | Borda da busca | `@title Borda da busca`; `@format color` |
| `menuBackgroundColor` | `HexColor` | Fundo do menu | `@title Fundo do menu`; `@format color` |
| `menuTextColor` | `HexColor` | Texto do menu | `@title Texto do menu`; `@format color` |
| `cartBackgroundColor` | `HexColor` | Fundo do badge do carrinho | `@title Fundo do badge do carrinho`; `@format color` |
| `cartTextColor` | `HexColor` | Texto do badge do carrinho | `@title Texto do badge do carrinho`; `@format color` |
| `floatingBackgroundColor` | `HexColor` | Fundo do header flutuante | `@title Fundo do header flutuante`; `@format color` |
| `floatingIconColor` | `HexColor` | Ícones do header flutuante | `@title Ícones do header flutuante`; `@format color` |
| `topbarBackgroundColor` | `HexColor` | Fundo da tarja superior | `@title Fundo da tarja superior`; `@format color` |
| `topbarTextColor` | `HexColor` | Texto da tarja superior | `@title Texto da tarja superior`; `@format color` |
| `transparentBackgroundColor` | `CssValue` | Fundo transparente | `@title Fundo transparente`; `@description Aceita uma cor, gradiente ou valor CSS usado quando o header está sobre o banner.` |
| `transparentBorderColor` | `CssValue` | Borda no modo transparente | `@title Borda no modo transparente`; `@description Aceita uma cor ou valor CSS.` |
| `transparentTextColor` | `HexColor` | Texto no modo transparente | `@title Texto no modo transparente`; `@format color` |
| `transparentIconColor` | `HexColor` | Ícones no modo transparente | `@title Ícones no modo transparente`; `@format color` |

### `HeaderLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `label` | `string` | Nome do modelo | `@title Nome do modelo`; `@description Nome exibido no painel para identificar o layout.`; `@uiHidden true` |
| `style` | `HeaderStyle` | Cores | `@title Cores`; `@description Cores específicas desta variante do header.` |
| `dimensions` | `HeaderDimensions` | Dimensões | `@title Dimensões`; `@description Altura e largura da logo quando o modelo disponibilizar esses controles.` |
| `behavior` | `HeaderBehavior` | Comportamento | `@title Comportamento`; `@description Regras especiais do header, como inverter a logo sobre banners.` |

### `HeaderDimensions`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `height` | `CssValue` | Altura do header | `@title Altura do header`; `@description Aceita unidades CSS, como 72px ou 4.5rem.` |
| `logoWidth` | `CssValue` | Largura da logo | `@title Largura da logo`; `@description Aceita unidades CSS, como 180px ou 12rem.` |

### `HeaderBehavior`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `invertLogoOnTransparent` | `boolean` | Inverter logo no transparente | `@title Inverter logo no transparente`; `@description Aplica o tratamento previsto para a logo quando o header estiver sobre uma imagem.` |

### `FooterStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo do footer | `@title Fundo do footer`; `@format color` |
| `titleColor` | `HexColor` | Cor dos títulos | `@title Cor dos títulos`; `@format color` |
| `textColor` | `HexColor` | Cor dos textos | `@title Cor dos textos`; `@format color` |
| `mutedTextColor` | `HexColor` | Cor dos textos secundários | `@title Cor dos textos secundários`; `@format color` |
| `linkColor` | `HexColor` | Cor dos links | `@title Cor dos links`; `@format color` |
| `linkHoverColor` | `HexColor` | Cor dos links ao passar o mouse | `@title Cor dos links ao passar o mouse`; `@format color` |
| `iconColor` | `HexColor` | Cor dos ícones | `@title Cor dos ícones`; `@format color` |
| `borderColor` | `HexColor` | Cor das divisórias | `@title Cor das divisórias`; `@format color` |
| `socialBackgroundColor` | `HexColor \| "transparent"` | Fundo dos botões sociais | `@title Fundo dos botões sociais`; `@description Use transparent para deixar o fundo sem preenchimento.`; `@format color` |
| `socialIconColor` | `HexColor` | Cor dos ícones sociais | `@title Cor dos ícones sociais`; `@format color` |
| `stampBackgroundColor` | `HexColor` | Fundo dos selos | `@title Fundo dos selos`; `@format color` |

### `NewsletterStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo do newsletter | `@title Fundo do newsletter`; `@format color` |
| `titleColor` | `HexColor` | Título do newsletter | `@title Título do newsletter`; `@format color` |
| `textColor` | `HexColor` | Texto do newsletter | `@title Texto do newsletter`; `@format color` |
| `borderColor` | `HexColor` | Borda do newsletter | `@title Borda do newsletter`; `@format color` |
| `inputBackgroundColor` | `HexColor` | Fundo do campo de e-mail | `@title Fundo do campo de e-mail`; `@format color` |
| `inputTextColor` | `HexColor` | Texto do campo de e-mail | `@title Texto do campo de e-mail`; `@format color` |
| `inputPlaceholderColor` | `HexColor` | Placeholder do campo | `@title Placeholder do campo`; `@format color` |
| `inputBorderColor` | `HexColor` | Borda do campo | `@title Borda do campo`; `@format color` |
| `buttonBackgroundColor` | `HexColor \| "transparent"` | Fundo do botão | `@title Fundo do botão`; `@description Use transparent para botão sem preenchimento.`; `@format color` |
| `buttonIconColor` | `HexColor` | Ícone do botão | `@title Ícone do botão`; `@format color` |
| `successBackgroundColor` | `HexColor` | Fundo de sucesso | `@title Fundo de sucesso`; `@format color` |
| `successTextColor` | `HexColor` | Texto de sucesso | `@title Texto de sucesso`; `@format color` |
| `successBorderColor` | `HexColor` | Borda de sucesso | `@title Borda de sucesso`; `@format color` |
| `errorTextColor` | `HexColor` | Texto de erro | `@title Texto de erro`; `@format color` |

### `CopyrightStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo do copyright | `@title Fundo do copyright`; `@format color` |
| `textColor` | `HexColor` | Texto do copyright | `@title Texto do copyright`; `@format color` |

### `FooterLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `label` | `string` | Nome do modelo | `@title Nome do modelo`; `@description Nome exibido no painel para identificar o layout.`; `@uiHidden true` |
| `style` | `FooterStyle` | Cores do footer | `@title Cores do footer`; `@description Cores do corpo principal do rodapé.` |
| `newsletterStyle` | `NewsletterStyle` | Cores do newsletter | `@title Cores do newsletter`; `@description Cores do newsletter integrado ao rodapé.` |
| `copyrightStyle` | `CopyrightStyle` | Cores do copyright | `@title Cores do copyright`; `@description Cores da faixa final do rodapé.` |

### `LayoutsConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `header` | `{ "layout-1": HeaderLayout; "layout-2": HeaderLayout; "layout-3": HeaderLayout; }` | Modelos de header | `@title Modelos de header`; `@description Escolha visual e cores de cada cabeçalho disponível.`; `@uiWidget variants`; `@uiSelector settings.theme.headerLayout` |
| `footer` | `{ "layout-1": FooterLayout; "layout-2": FooterLayout; "layout-3": FooterLayout; }` | Modelos de footer | `@title Modelos de footer`; `@description Cada modelo inclui corpo, newsletter e copyright.`; `@uiWidget variants`; `@uiSelector settings.theme.footerLayout` |

### `PixBadge`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Exibir selo do Pix | `@title Exibir selo do Pix`; `@description Mostra a economia do Pix quando o destaque principal continuar no preço padrão.` |
| `backgroundColor` | `HexColor` | Cor de fundo do selo | `@title Cor de fundo do selo`; `@format color` |
| `textColor` | `HexColor` | Cor do texto do selo | `@title Cor do texto do selo`; `@format color` |
| `fontSize` | `CssValue` | Tamanho do texto | `@title Tamanho do texto` |
| `alignment` | `\| "preset" \| TextAlignment` | Alinhamento do selo | `@title Alinhamento do selo`; `@description "preset" segue o layout do card. "left", "center" e "right" posicionam o selo manualmente.` |
| `showSavings` | `boolean` | Mostrar economia | `@title Mostrar economia`; `@description Exibe a diferença de preço quando ela estiver disponível.` |

### `ShelfImageStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `aspectRatio` | `CssValue` | Proporção da imagem | `@title Proporção da imagem`; `@description Exemplos: 1:1 para quadrada, 3:4 para retrato e 4:3 para imagem mais larga.` |
| `borderRadius` | `BorderRadius` | Cantos da imagem | `@title Cantos da imagem`; `@description "rounded-none" deixa cantos retos. "rounded-selector" aplica o arredondamento padrão do tema. "rounded-full" deixa os cantos totalmente redondos. Também aceita uma medida personalizada.` |

### `ShelfTypography`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `preset` | `\| "default" \| "medium" \| "large"` | Tamanho dos textos | `@title Tamanho dos textos`; `@description "default" é equilibrado. "medium" e "large" aumentam a leitura e ocupam mais espaço no card.` |

### `VariationSwatches`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `show` | `boolean` | Exibir opções | `@title Exibir opções`; `@description Mostra as opções disponíveis diretamente nos cards de produto.` |
| `placement` | `\| "above-image" \| "above-title" \| "below-title"` | Posição das opções | `@title Posição das opções`; `@description Escolha se aparecem acima da foto, acima do nome ou abaixo do nome do produto.` |
| `width` | `number` | Tamanho das opções | `@title Tamanho das opções`; `@description Largura, em pixels, dos botões de cor ou modelo.` |
| `borderRadius` | `"none" \| "selector" \| "full"` | Formato das opções | `@title Formato das opções`; `@description "none" deixa cantos retos, "selector" usa o formato padrão e "full" deixa a opção circular.` |
| `position` | `TextAlignment` | Alinhamento das opções | `@title Alinhamento das opções`; `@description Posiciona os seletores à esquerda, no centro ou à direita do card.` |

### `ShelfBuyButton`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `position` | `\| "shelf" \| "shelf-hover" \| "inside-image-rounded"` | Onde mostrar o botão | `@title Onde mostrar o botão`; `@description "shelf" mantém o botão sempre visível abaixo do produto. "shelf-hover" mostra ao passar o mouse, somente no computador. "inside-image-rounded" coloca o botão sobre a foto.` |
| `text` | `string` | Texto do botão | `@title Texto do botão`; `@description Texto exibido na ação principal do card.` |
| `textWeight` | `\| "font-medium" \| "font-semibold" \| "font-bold"` | Espessura do texto | `@title Espessura do texto`; `@description Médio é discreto, seminegrito dá mais destaque e negrito é a opção mais forte.` |
| `textSize` | `\| "text-xs" \| "text-sm" \| "text-base"` | Tamanho do texto | `@title Tamanho do texto`; `@description Escolha text-xs, text-sm ou text-base para controlar a leitura do botão.` |
| `radius` | `BorderRadius` | Cantos do botão | `@title Cantos do botão` |
| `textTransform` | `\| "normal-case" \| "uppercase" \| "lowercase" \| "capitalize"` | Estilo das letras | `@title Estilo das letras`; `@description "normal-case" mantém o texto como foi escrito. "uppercase" usa maiúsculas, "lowercase" usa minúsculas e "capitalize" deixa a inicial de cada palavra em maiúscula.` |
| `backgroundColor` | `HexColor` | Cor de fundo | `@title Cor de fundo`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `iconColor` | `HexColor` | Cor do ícone | `@title Cor do ícone`; `@format color` |

### `ShelfBuyWhatsapp`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar compra pelo WhatsApp | `@title Ativar compra pelo WhatsApp`; `@description Mostra uma ação alternativa para conversar sobre o produto.` |
| `mode` | `\| "shelf-mode" \| "inside-image"` | Onde mostrar | `@title Onde mostrar`; `@description "shelf-mode" mantém a ação abaixo do card. "inside-image" coloca o atalho sobre a foto do produto.` |
| `text` | `string` | Texto principal | `@title Texto principal`; `@description Texto exibido no botão completo abaixo do card.` |
| `helperText` | `string` | Texto da mensagem | `@title Texto da mensagem`; `@description Início da mensagem enviada ao WhatsApp junto com o produto.` |
| `shelfStyle` | `ShelfWhatsappShelfStyle` | Estilo abaixo do card | `@title Estilo abaixo do card`; `@description Cores usadas quando o modo for shelf-mode.` |
| `floatingStyle` | `ShelfWhatsappFloatingStyle` | Estilo sobre a imagem | `@title Estilo sobre a imagem`; `@description Cores do círculo usado quando o modo for inside-image.` |

### `ShelfWhatsappShelfStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo do botão WhatsApp | `@title Fundo do botão WhatsApp`; `@format color` |
| `textColor` | `HexColor` | Texto do botão WhatsApp | `@title Texto do botão WhatsApp`; `@format color` |

### `ShelfWhatsappFloatingStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo do ícone WhatsApp | `@title Fundo do ícone WhatsApp`; `@format color` |
| `iconColor` | `HexColor` | Cor do ícone WhatsApp | `@title Cor do ícone WhatsApp`; `@format color` |

### `ShelfFavorites`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Exibir favoritos | `@title Exibir favoritos`; `@description Mostra ou oculta o botão de favoritos nos cards.` |
| `backgroundColor` | `HexColor` | Cor de fundo | `@title Cor de fundo`; `@format color` |
| `iconColor` | `HexColor` | Cor do ícone | `@title Cor do ícone`; `@format color` |

### `ShelvesConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `widthMode` | `WidthMode` | Modo de largura | `@title Modo de largura`; `@description "layout" acompanha a largura padrão da loja. "boxed" limita os cards no centro. "full-bleed" ocupa a tela de ponta a ponta.` |
| `gapBetween` | `CssValue` | Espaço entre cards | `@title Espaço entre cards`; `@description Aceita unidades CSS, como 0.5rem ou 16px.` |
| `slidesPerView` | `SlidesPerView` | Produtos visíveis | `@title Produtos visíveis`; `@description Quantidade de produtos exibidos em cada dispositivo.` |
| `imageStyle` | `ShelfImageStyle` | Aparência das imagens | `@title Aparência das imagens`; `@description Proporção e arredondamento das imagens dos produtos.` |
| `paddingPriceArea` | `number \| CssValue` | Espaço da área de preço | `@title Espaço da área de preço`; `@description Espaço interno da área de informações. Aceita número em pixels ou unidade CSS usada pelo tema.` |
| `productNameMinHeight` | `number \| CssValue` | Altura mínima do nome | `@title Altura mínima do nome`; `@description Reserva altura para manter os cards alinhados mesmo quando os nomes têm tamanhos diferentes.` |
| `productInfoMinHeight` | `number \| CssValue` | Altura mínima das informações | `@title Altura mínima das informações`; `@description Reserva espaço adicional para preços, Pix e condições quando configurado no card.` |
| `productNameMaxLines` | `number` | Máximo de linhas no nome | `@title Máximo de linhas no nome`; `@description Limita a quantidade de linhas para evitar que nomes longos desalinhem a vitrine.` |
| `productInfoTextPosition` | `TextAlignment` | Alinhamento das informações | `@title Alinhamento das informações`; `@description Alinha nome, preço e condições à esquerda, no centro ou à direita.` |
| `typography` | `ShelfTypography` | Tamanho dos textos | `@title Tamanho dos textos`; `@description Presets para facilitar a leitura dos cards: default, medium ou large.` |
| `pricing` | `ShelfPricing` | Destaque de preço | `@title Destaque de preço`; `@description Escolha o preço principal exibido e configure o destaque opcional do Pix.` |
| `variationSwatches` | `VariationSwatches` | Opções de cor, tamanho ou modelo | `@title Opções de cor, tamanho ou modelo`; `@description Exibe variações diretamente nos cards.` |
| `buyButton` | `ShelfBuyButton` | Botão de compra | `@title Botão de compra`; `@description Posição, texto e aparência da ação principal dos cards.` |
| `buyWhatsapp` | `ShelfBuyWhatsapp` | Compra pelo WhatsApp | `@title Compra pelo WhatsApp`; `@description Ação alternativa abaixo ou sobre a imagem do card.` |
| `favorites` | `ShelfFavorites` | Favoritos | `@title Favoritos`; `@description Configura o botão de salvar produtos nos cards.` |

### `ShelfPricing`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `highlight` | `"default" \| "pix"` | Preço principal | `@title Preço principal`; `@description "default" mantém o preço normal como destaque. "pix" mostra o valor à vista como preço principal.` |
| `pixBadge` | `PixBadge` | Tarja de desconto no Pix | `@title Tarja de desconto no Pix`; `@description Exibe o valor no Pix e a economia quando o preço principal não estiver configurado para destacar o Pix.` |

### `PdpBuyWhatsapp`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar botão na página de produto | `@title Ativar botão na página de produto`; `@description Mostra ou oculta a ação de compra pelo WhatsApp na PDP.` |
| `text` | `string` | Texto do botão | `@title Texto do botão`; `@description Texto exibido na ação de WhatsApp.` |
| `helperText` | `string` | Texto da mensagem | `@title Texto da mensagem`; `@description Mensagem inicial enviada ao WhatsApp junto com os dados do produto.` |
| `backgroundColor` | `HexColor` | Fundo do botão | `@title Fundo do botão`; `@format color` |
| `textColor` | `HexColor` | Texto do botão | `@title Texto do botão`; `@format color` |
| `borderColor` | `HexColor` | Borda do botão | `@title Borda do botão`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento do botão | `@title Arredondamento do botão`; `@description Aceita unidades CSS, como 0.5rem ou 9999px.` |

### `CatalogConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `layout` | `LayoutId` | Modelo do catálogo | `@title Modelo do catálogo`; `@description "layout-1" usa a organização clássica. "layout-2" amplia a vitrine de produtos. "layout-3" usa uma apresentação editorial com mais destaque visual.` |

### `PdpConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `layout` | `LayoutId` | Modelo da página de produto | `@title Modelo da página de produto`; `@description "layout-1" usa a organização clássica. "layout-2" prioriza as informações de compra. "layout-3" dá mais destaque às imagens e à apresentação do produto.` |
| `buyWhatsapp` | `PdpBuyWhatsapp` | Compra pelo WhatsApp | `@title Compra pelo WhatsApp`; `@description Configura a ação de compra pelo WhatsApp exibida na página do produto.` |

### `SettingsConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `theme` | `ThemeConfig` | Tema | `@title Tema`; `@description Layout global, paleta, menu e títulos da loja.` |
| `layouts` | `LayoutsConfig` | Cabeçalho e rodapé | `@title Cabeçalho e rodapé`; `@description Cores e comportamento dos modelos de cabeçalho e rodapé.` |
| `catalog` | `CatalogConfig` | Catálogo | `@title Catálogo`; `@description Escolha como os produtos serão organizados nas páginas de categorias e busca.` |
| `shelves` | `ShelvesConfig` | Vitrines de produtos | `@title Vitrines de produtos`; `@description Aparência, tipografia, preços e ações dos cards nas vitrines.` |
| `pdp` | `PdpConfig` | Página de produto | `@title Página de produto`; `@description Escolha o modelo visual e configure as ações exclusivas da página de produto.` |

### `ComponentStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor \| "transparent"` | Fundo | `@title Fundo`; `@description Use transparent para manter o fundo da página.`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `borderColor` | `HexColor` | Borda | `@title Borda`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS, como 8px ou 1rem.` |

### `Benefit`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `icon` | `BenefitIcon` | Ícone | `@title Ícone`; `@description Escolha um dos ícones disponíveis no sprite do tema. Este campo não aceita nomes personalizados.` |
| `title` | `string` | Título | `@title Título`; `@description Texto principal do benefício.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto complementar exibido abaixo do título.` |

### `BenefitsBarContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `benefits` | `Benefit[]` | Benefícios | `@title Benefícios`; `@description Adicione um dos ícones disponíveis, um título e uma descrição para cada benefício.` |

### `BenefitsBarStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Cor de fundo | `@title Cor de fundo`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `fontSize` | `CssValue` | Tamanho do texto | `@title Tamanho do texto`; `@description Aceita unidades CSS, como 14px ou 0.875rem.` |
| `height` | `CssValue` | Altura da barra | `@title Altura da barra`; `@description Aceita unidades CSS, como 70px ou 4.375rem.` |

### `BenefitsBarLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `type` | `"grid" \| "carousel"` | Tipo de layout | `@title Tipo de layout`; `@description "grid" mantém os benefícios lado a lado. "carousel" ativa o carrossel com setas, dots e autoplay.` |

### `CountdownLabels`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `days` | `string` | Dias | `@title Dias`; `@description Texto exibido abaixo da quantidade de dias.` |
| `hours` | `string` | Horas | `@title Horas`; `@description Texto exibido abaixo da quantidade de horas.` |
| `minutes` | `string` | Minutos | `@title Minutos`; `@description Texto exibido abaixo da quantidade de minutos.` |
| `seconds` | `string` | Segundos | `@title Segundos`; `@description Texto exibido abaixo da quantidade de segundos.` |

### `ImageLink`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Nome ou texto alternativo de apoio do item.` |
| `imageUrl` | `Url` | Imagem | `@title Imagem`; `@format imagepicker` |
| `imageAlt` | `string` | Texto alternativo | `@title Texto alternativo`; `@description Descrição da imagem para acessibilidade.` |
| `url` | `Url` | Link | `@title Link`; `@description Destino opcional ao clicar na imagem.` |
| `newTab` | `boolean` | Abrir em nova aba | `@title Abrir em nova aba`; `@description Mantém a loja aberta ao acessar o destino.` |

### `ProductReview`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `author` | `string` | Autor | `@title Autor`; `@description Nome exibido no card da avaliação.` |
| `rating` | `number` | Nota | `@title Nota`; `@description Nota de 1 a 5 estrelas.` |
| `review` | `string` | Texto da avaliação | `@title Texto da avaliação`; `@description Comentário exibido no card.` |
| `productName` | `string` | Produto avaliado | `@title Produto avaliado`; `@description Nome do produto relacionado à avaliação.` |
| `productUrl` | `Url` | Link do produto | `@title Link do produto` |
| `imageUrl` | `Url` | Foto da avaliação | `@title Foto da avaliação`; `@format imagepicker` |
| `imageAlt` | `string` | Texto alternativo da foto | `@title Texto alternativo da foto`; `@description Descrição da imagem para acessibilidade.` |

### `Testimonial`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `author` | `string` | Nome do cliente | `@title Nome do cliente`; `@description Nome exibido como autor do depoimento.` |
| `role` | `string` | Cargo ou identificação | `@title Cargo ou identificação`; `@description Texto complementar, como cliente verificada ou cliente desde 2022.` |
| `rating` | `number` | Nota | `@title Nota`; `@description Nota de 1 a 5 estrelas.` |
| `verified` | `boolean` | Cliente verificado | `@title Cliente verificado`; `@description Exibe a indicação de verificação.` |
| `date` | `string` | Data interna | `@title Data interna`; `@description Data usada como referência do depoimento.` |
| `dateLabel` | `string` | Data exibida | `@title Data exibida`; `@description Texto que aparece no card, como Cliente desde 2022.` |
| `testimonial` | `string` | Depoimento | `@title Depoimento`; `@description Texto da experiência do cliente com a loja.` |
| `imageUrl` | `Url` | Foto do cliente | `@title Foto do cliente`; `@format imagepicker` |
| `imageAlt` | `string` | Texto alternativo da foto | `@title Texto alternativo da foto`; `@description Descrição da foto para acessibilidade.` |

### `MinicartBenefitsProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar benefícios | `@title Ativar benefícios`; `@description Exibe ou oculta as metas de compra no minicart.` |
| `benefits` | `MinicartBenefit[]` | Metas do carrinho | `@title Metas do carrinho`; `@description Adicione metas de frete grátis ou brinde baseadas no valor total do carrinho.` |
| `style` | `MinicartBenefitsStyle` | Aparência | `@title Aparência`; `@description Cores do card, trilho de progresso, ícone e estado concluído.` |

### `MinicartBenefit`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar meta | `@title Ativar meta`; `@description Permite ocultar uma meta sem removê-la do cadastro.` |
| `type` | `"free-shipping" \| "gift"` | Tipo da meta | `@title Tipo da meta`; `@description Escolha frete grátis ou brinde.` |
| `title` | `string` | Título da meta | `@title Título da meta`; `@description Nome curto exibido no card.` |
| `targetValue` | `number` | Valor para concluir | `@title Valor para concluir`; `@description Valor mínimo do carrinho necessário para concluir a meta.` |
| `pendingText` | `string` | Texto pendente | `@title Texto pendente`; `@description Mensagem exibida antes de atingir o valor.` |
| `completedText` | `string` | Texto concluído | `@title Texto concluído`; `@description Mensagem exibida quando a meta for alcançada.` |

### `MinicartBenefitsStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo dos cards | `@title Fundo dos cards`; `@format color` |
| `textColor` | `HexColor` | Texto principal | `@title Texto principal`; `@format color` |
| `mutedTextColor` | `HexColor` | Texto secundário | `@title Texto secundário`; `@format color` |
| `borderColor` | `HexColor` | Borda dos cards | `@title Borda dos cards`; `@format color` |
| `trackColor` | `HexColor` | Fundo do trilho | `@title Fundo do trilho`; `@format color` |
| `progressColor` | `HexColor` | Progresso da meta | `@title Progresso da meta`; `@format color` |
| `completedColor` | `HexColor` | Progresso concluído | `@title Progresso concluído`; `@format color` |
| `iconBackgroundColor` | `HexColor` | Fundo do ícone | `@title Fundo do ícone`; `@format color` |
| `iconColor` | `HexColor` | Cor do ícone | `@title Cor do ícone`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento dos cards | `@title Arredondamento dos cards`; `@description Aceita valores como 12px ou 0.75rem.` |

### `MinicartBenefitsComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `MinicartBenefitsProps` | Configurações | `@title Configurações`; `@description Metas de valor e estilo dos benefícios exibidos no minicart.` |

### `AnnouncementBarContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `messages` | `string[]` | Mensagens | `@title Mensagens`; `@description Cada item representa uma mensagem exibida no topo.` |

### `AnnouncementBarStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `fontSize` | `CssValue` | Tamanho do texto | `@title Tamanho do texto`; `@description Aceita unidades CSS.` |
| `height` | `CssValue` | Altura | `@title Altura`; `@description Aceita unidades CSS.` |
| `fontWeight` | `"normal" \| "medium" \| "semibold" \| "bold"` | Peso do texto | `@title Peso do texto`; `@description Peso visual da mensagem na tarja.` |

### `AnnouncementBarCarousel`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar carrossel | `@title Ativar carrossel`; `@description Ativa a rotação das mensagens da tarja.` |
| `slidesPerView` | `number` | Itens visíveis | `@title Itens visíveis`; `@description Quantidade de mensagens visíveis ao mesmo tempo.` |
| `navigation` | `CarouselNavigation` | Navegação | `@title Navegação`; `@description Setas e pontos da tarja.` |
| `autoplay` | `Autoplay` | Troca automática | `@title Troca automática`; `@description Intervalo em milissegundos.` |

### `AnnouncementBarProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `layout` | `WidthLayout` | Largura | `@title Largura`; `@description Controla somente o conteúdo interno; o fundo permanece em largura total.` |
| `content` | `AnnouncementBarContent` | Conteúdo | `@title Conteúdo`; `@description Mensagens exibidas na tarja.` |
| `style` | `AnnouncementBarStyle` | Estilo | `@title Estilo`; `@description Cores, altura e tipografia.` |
| `carousel` | `AnnouncementBarCarousel` | Carrossel | `@title Carrossel`; `@description Navegação e troca automática das mensagens.` |

### `AnnouncementBarComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `AnnouncementBarProps` | Configurações | `@title Configurações`; `@description Mensagens, carrossel e estilo da tarja superior.` |

### `BenefitsBarProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `BenefitsBarContent` | Conteúdo | `@title Conteúdo`; `@description Benefícios e ícones permitidos pelo sprite do tema.` |
| `style` | `BenefitsBarStyle` | Estilo | `@title Estilo`; `@description Cores, tipografia e altura da faixa.` |
| `layout` | `BenefitsBarLayout` | Layout | `@title Layout`; `@description Grade ou carrossel responsivo.` |

### `BenefitsBarComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `BenefitsBarProps` | Configurações | `@title Configurações`; `@description Benefícios, carrossel e estilo da tarja.` |

### `PromotionContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Título da campanha.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto de apoio da campanha.` |
| `cta` | `Cta` | CTA | `@title CTA`; `@description Botão opcional para acessar todas as ofertas.` |

### `PromotionCampaign`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `startAt` | `string` | Início da campanha | `@title Início da campanha`; `@description Formato YYYY-MM-DDTHH:mm:ss, interpretado no horário local do visitante.` |
| `endAt` | `string` | Fim da campanha | `@title Fim da campanha`; `@description Deve ser posterior ao início e usar YYYY-MM-DDTHH:mm:ss.` |

### `PromotionCountdown`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `prefix` | `string` | Prefixo | `@title Prefixo`; `@description Texto exibido antes do contador.` |
| `labels` | `CountdownLabels` | Rótulos | `@title Rótulos`; `@description Textos exibidos abaixo das unidades de tempo.` |

### `PromotionStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `sectionBackgroundColor` | `HexColor` | Fundo da seção | `@title Fundo da seção`; `@format color` |
| `bannerBackgroundColor` | `HexColor` | Fundo do banner | `@title Fundo do banner`; `@format color` |
| `bannerTextColor` | `HexColor` | Texto do banner | `@title Texto do banner`; `@format color` |
| `timerBackgroundColor` | `\| HexColor \| "transparent"` | Fundo do contador | `@title Fundo do contador`; `@description Cor da superfície que envolve o cronômetro.`; `@format color` |
| `timerTextColor` | `HexColor` | Texto do contador | `@title Texto do contador`; `@format color` |
| `accentColor` | `HexColor` | Cor de destaque | `@title Cor de destaque`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `PromotionShowcaseProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `PromotionContent` | Conteúdo | `@title Conteúdo`; `@description Título, descrição e CTA.` |
| `campaign` | `PromotionCampaign` | Campanha | `@title Campanha`; `@description Período em que a seção deve ficar visível.` |
| `countdown` | `PromotionCountdown` | Contador | `@title Contador`; `@description Prefixo e rótulos do cronômetro.` |
| `layout` | `CarouselLayout` | Carrossel de produtos | `@title Carrossel de produtos`; `@description Quantidade, navegação e autoplay da vitrine.` |
| `style` | `PromotionStyle` | Estilo | `@title Estilo`; `@description Cores do fundo, banner, contador e destaque.` |

### `PromotionShowcaseComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `PromotionShowcaseProps` | Configurações | `@title Configurações`; `@description Conteúdo, período, contador e vitrine promocional.` |

### `ProductCardCountdownCampaign`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `sku` | `string` | SKU | `@title SKU`; `@description SKU do produto. Use * para aplicar a campanha a todos os produtos.` |
| `label` | `string` | Rótulo | `@title Rótulo`; `@description Texto curto exibido no contador.` |
| `startAt` | `string` | Início | `@title Início`; `@description Data local no formato YYYY-MM-DDTHH:mm:ss.` |
| `endAt` | `string` | Fim | `@title Fim`; `@description Data local no formato YYYY-MM-DDTHH:mm:ss.` |

### `ProductCardCountdownContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Texto exibido acima do tempo restante.` |

### `ProductCardCountdownStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `accentColor` | `HexColor` | Cor de destaque | `@title Cor de destaque`; `@format color` |
| `borderColor` | `HexColor` | Borda | `@title Borda`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `ProductCardCountdownProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar contador | `@title Ativar contador`; `@description Mostra ou oculta os contadores configurados nos cards.` |
| `content` | `ProductCardCountdownContent` | Conteúdo | `@title Conteúdo`; `@description Título do contador.` |
| `labels` | `CountdownLabels` | Rótulos | `@title Rótulos`; `@description Dias, horas, minutos e segundos.` |
| `campaigns` | `ProductCardCountdownCampaign[]` | Campanhas | `@title Campanhas`; `@description Associe cada período a um SKU ou use * para todos.` |
| `style` | `ProductCardCountdownStyle` | Estilo | `@title Estilo`; `@description Cores e acabamento do contador.` |

### `ProductCardCountdownComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ProductCardCountdownProps` | Configurações | `@title Configurações`; `@description Campanhas por SKU e aparência do contador nos cards.` |

### `ProductCardBadge`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar selo | `@title Ativar selo`; `@description Mostra ou oculta este selo nos produtos associados.` |
| `label` | `string` | Texto do selo | `@title Texto do selo`; `@description Texto curto exibido na etiqueta do produto.` |
| `skus` | `string[]` | SKUs | `@title SKUs`; `@description Produtos que recebem este selo. Use * para todos.` |
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |

### `ProductCardBadgesProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `badges` | `ProductCardBadge[]` | Selos personalizados | `@title Selos personalizados`; `@description Cadastre vários selos e associe cada um aos SKUs correspondentes.` |

### `ProductCardBadgesComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ProductCardBadgesProps` | Configurações | `@title Configurações`; `@description Lista de selos personalizados por SKU.` |

### `ProductCardVideo`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar vídeo | `@title Ativar vídeo`; `@description Permite que este vídeo substitua a imagem do produto.` |
| `sku` | `string` | SKU | `@title SKU`; `@description Produto que receberá o vídeo.` |
| `url` | `Url` | Vídeo MP4 | `@title Vídeo MP4`; `@description URL pública do arquivo de vídeo.` |
| `poster` | `Url` | Capa do vídeo | `@title Capa do vídeo`; `@description Imagem usada enquanto o vídeo carrega.`; `@format imagepicker` |

### `ProductCardVideosProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `videos` | `ProductCardVideo[]` | Vídeos dos produtos | `@title Vídeos dos produtos`; `@description Associe vídeos MP4 a SKUs específicos para substituir a imagem nas vitrines e na PDP.` |

### `ProductCardVideosComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ProductCardVideosProps` | Configurações | `@title Configurações`; `@description Lista de vídeos reproduzidos no lugar da imagem do produto.` |

### `ProductSizeGuide`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar guia | `@title Ativar guia`; `@description Permite usar esta tabela nos produtos associados.` |
| `title` | `string` | Título do guia | `@title Título do guia`; `@description Nome exibido para identificar a tabela de medidas.` |
| `imageUrl` | `Url` | Imagem da tabela | `@title Imagem da tabela`; `@format imagepicker` |
| `imageAlt` | `string` | Texto alternativo | `@title Texto alternativo`; `@description Descrição da tabela para acessibilidade.` |
| `skus` | `string[]` | SKUs | `@title SKUs`; `@description Produtos que usam este guia de medidas.` |

### `ProductSizeGuideButtonStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `borderColor` | `HexColor` | Borda | `@title Borda`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `ProductSizeGuideModalStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `borderColor` | `HexColor` | Borda | `@title Borda`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `ProductSizeGuidesProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar tabelas de medidas | `@title Ativar tabelas de medidas`; `@description Habilita o recurso de tabela de medidas na PDP.` |
| `buttonLabel` | `string` | Texto do botão | `@title Texto do botão`; `@description Texto do botão que abre a tabela.` |
| `guides` | `ProductSizeGuide[]` | Guias | `@title Guias`; `@description Associe tabelas de medidas a SKUs.` |
| `buttonStyle` | `ProductSizeGuideButtonStyle` | Estilo do botão | `@title Estilo do botão`; `@description Cores e arredondamento do acionador.` |
| `modalStyle` | `ProductSizeGuideModalStyle` | Estilo do modal | `@title Estilo do modal`; `@description Cores e arredondamento da tabela aberta.` |

### `ProductSizeGuidesComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ProductSizeGuidesProps` | Configurações | `@title Configurações`; `@description Guias, botão e estilo do modal de medidas.` |

### `ProductCouponContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `prefix` | `string` | Prefixo | `@title Prefixo`; `@description Texto antes do código, como Cupom 1ª compra:.` |
| `code` | `string` | Código | `@title Código`; `@description Código copiável exibido na PDP.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto de apoio abaixo do código.` |
| `copyButtonText` | `string` | Texto para copiar | `@title Texto para copiar`; `@description Texto exibido antes da cópia.` |
| `copiedText` | `string` | Texto após copiar | `@title Texto após copiar`; `@description Feedback exibido depois que o código for copiado.` |

### `ProductCouponStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `borderColor` | `HexColor` | Borda | `@title Borda`; `@format color` |
| `codeBackgroundColor` | `HexColor` | Fundo do código | `@title Fundo do código`; `@format color` |
| `codeTextColor` | `HexColor` | Texto do código | `@title Texto do código`; `@format color` |
| `codeBorderColor` | `HexColor` | Borda do código | `@title Borda do código`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `ProductCouponProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar cupom | `@title Ativar cupom`; `@description Mostra ou oculta o bloco de cupom nos produtos associados.` |
| `skus` | `string[]` | SKUs | `@title SKUs`; `@description Produtos que devem exibir este cupom.` |
| `content` | `ProductCouponContent` | Conteúdo | `@title Conteúdo`; `@description Prefixo, código, descrição e feedback de cópia.` |
| `style` | `ProductCouponStyle` | Estilo | `@title Estilo`; `@description Cores do bloco e do código copiável.` |

### `ProductCouponComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ProductCouponProps` | Configurações | `@title Configurações`; `@description Código, textos, SKUs e estilo do cupom na página de produto.` |

### `FaqItem`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `question` | `string` | Pergunta | `@title Pergunta`; `@description Texto que a pessoa verá antes de expandir o item.` |
| `answer` | `string` | Resposta | `@title Resposta`; `@description Conteúdo exibido quando a pergunta for aberta.` |

### `FaqContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título da seção | `@title Título da seção`; `@description Título exibido acima das perguntas.` |
| `description` | `string` | Descrição da seção | `@title Descrição da seção`; `@description Texto de apoio exibido abaixo do título.` |
| `items` | `FaqItem[]` | Perguntas | `@title Perguntas`; `@description Adicione as perguntas e respostas da seção.` |

### `FaqLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `type` | `"accordion"` | Tipo de layout | `@title Tipo de layout`; `@description Atualmente o tema usa o formato accordion.` |
| `animation` | `"collapse"` | Animação | `@title Animação`; `@description Atualmente o tema usa a animação collapse.` |

### `FaqStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `titleColor` | `HexColor` | Cor do título | `@title Cor do título`; `@format color` |
| `titleFontSize` | `CssValue` | Tamanho do título | `@title Tamanho do título`; `@description Aceita unidades CSS.` |
| `descriptionColor` | `HexColor` | Cor da descrição | `@title Cor da descrição`; `@format color` |
| `descriptionFontSize` | `CssValue` | Tamanho da descrição | `@title Tamanho da descrição`; `@description Aceita unidades CSS.` |

### `FaqProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `FaqContent` | Conteúdo | `@title Conteúdo`; `@description Perguntas e respostas.` |
| `layout` | `FaqLayout` | Layout | `@title Layout`; `@description Largura e comportamento do accordion.` |
| `style` | `FaqStyle` | Estilo | `@title Estilo`; `@description Cores e tamanhos dos textos.` |

### `FaqComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `FaqProps` | Configurações | `@title Configurações`; `@description Perguntas, respostas, largura e aparência da seção.` |

### `ScrollBarContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `messages` | `string[]` | Mensagens | `@title Mensagens`; `@description Mensagens curtas que serão repetidas na faixa.` |

### `ScrollBarStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `fontSize` | `CssValue` | Tamanho do texto | `@title Tamanho do texto`; `@description Aceita unidades CSS.` |
| `height` | `CssValue` | Altura | `@title Altura`; `@description Aceita unidades CSS.` |
| `fontWeight` | `"normal" \| "medium" \| "semibold" \| "bold"` | Peso do texto | `@title Peso do texto`; `@description Escolha o peso visual da mensagem.` |

### `ScrollBarCarousel`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar movimento | `@title Ativar movimento`; `@description Quando ativado, as mensagens percorrem a faixa continuamente.` |
| `speed` | `number` | Velocidade | `@title Velocidade`; `@description Intervalo em milissegundos usado pelo movimento.` |

### `ScrollBarSeparator`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Exibir separador | `@title Exibir separador`; `@description Mostra um caractere entre as mensagens.` |
| `character` | `string` | Caractere | `@title Caractere`; `@description Símbolo usado entre mensagens. Exemplo: •` |
| `color` | `HexColor` | Cor | `@title Cor`; `@format color` |

### `ScrollBarProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `layout` | `WidthLayout` | Largura | `@title Largura`; `@description Controla a área interna; o fundo permanece em largura total.` |
| `content` | `ScrollBarContent` | Conteúdo | `@title Conteúdo`; `@description Mensagens da faixa.` |
| `style` | `ScrollBarStyle` | Estilo | `@title Estilo`; `@description Cores, altura e tipografia.` |
| `carousel` | `ScrollBarCarousel` | Movimento | `@title Movimento`; `@description Configuração do marquee.` |
| `separator` | `ScrollBarSeparator` | Separador | `@title Separador`; `@description Caractere exibido entre mensagens.` |

### `ScrollBarComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ScrollBarProps` | Configurações | `@title Configurações`; `@description Mensagens, separador, movimento e aparência da faixa.` |

### `QuadBannerItem`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Nome interno do banner.` |
| `alt` | `string` | Texto alternativo | `@title Texto alternativo`; `@description Descrição da imagem para acessibilidade.` |
| `imageUrl` | `Url` | Imagem desktop | `@title Imagem desktop`; `@format imagepicker` |
| `mobileImageUrl` | `Url` | Imagem mobile | `@title Imagem mobile`; `@format imagepicker` |
| `url` | `Url` | Link | `@title Link`; `@description Destino opcional do banner.` |
| `newTab` | `boolean` | Abrir em nova aba | `@title Abrir em nova aba`; `@description Mantém a loja aberta ao acessar o link do banner.` |

### `QuadBannerColumns`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `desktop` | `number` | Desktop | `@title Desktop`; `@description Quantidade de banners exibidos por linha em telas grandes.` |
| `tablet` | `number` | Tablet | `@title Tablet`; `@description Quantidade de banners exibidos por linha em tablets.` |
| `mobile` | `number` | Mobile | `@title Mobile`; `@description Quantidade de banners exibidos por linha em celulares.` |

### `QuadBannerLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `columns` | `QuadBannerColumns` | Colunas | `@title Colunas`; `@description Quantidade de banners por dispositivo.` |
| `gap` | `CssValue` | Espaço entre banners | `@title Espaço entre banners`; `@description Aceita unidades CSS.` |

### `QuadBannerImage`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `aspectRatio` | `CssValue` | Proporção | `@title Proporção`; `@description Exemplos: 1:1, 4:3 e 16:9.` |
| `objectFit` | `"cover" \| "contain"` | Ajuste da imagem | `@title Ajuste da imagem`; `@description "cover" preenche o espaço; "contain" preserva toda a imagem.` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `QuadBannerContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `banners` | `QuadBannerItem[]` | Banners | `@title Banners`; `@description Adicione até quatro banners com imagens e links opcionais.` |

### `QuadBannerGridProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `QuadBannerContent` | Conteúdo | `@title Conteúdo`; `@description Banners da grade.` |
| `layout` | `QuadBannerLayout` | Layout | `@title Layout`; `@description Colunas, largura e espaçamento.` |
| `image` | `QuadBannerImage` | Imagens | `@title Imagens`; `@description Proporção, ajuste e cantos.` |
| `style` | `ComponentStyle` | Estilo | `@title Estilo`; `@description Cores opcionais compartilhadas.` |

### `QuadBannerGridComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `QuadBannerGridProps` | Configurações | `@title Configurações`; `@description Banners, grade, imagens e estilo do grid.` |

### `DepartmentCategory`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `name` | `string` | Nome da categoria | `@title Nome da categoria`; `@description Texto exibido abaixo da imagem.` |
| `imageUrl` | `Url` | Imagem | `@title Imagem`; `@format imagepicker` |
| `url` | `Url` | Link da categoria | `@title Link da categoria`; `@description Destino ao clicar no departamento.` |

### `SlideDepartmentContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título da seção | `@title Título da seção`; `@description Título exibido acima dos departamentos.` |
| `categories` | `DepartmentCategory[]` | Categorias | `@title Categorias`; `@description Departamentos exibidos no carrossel.` |

### `SlideDepartmentImage`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `aspectRatio` | `CssValue` | Proporção | `@title Proporção`; `@description Exemplos: 1:1 e 3:4.` |
| `borderRadius` | `BorderRadius` | Arredondamento | `@title Arredondamento`; `@description Preset do tema ou medida CSS.` |
| `objectFit` | `"cover" \| "contain"` | Ajuste da imagem | `@title Ajuste da imagem`; `@description "cover" preenche o espaço; "contain" preserva toda a imagem.` |

### `SlideDepartmentStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `titleColor` | `HexColor` | Cor do título | `@title Cor do título`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `backgroundColor` | `HexColor \| "transparent"` | Fundo | `@title Fundo`; `@description Cor de fundo da seção de departamentos.`; `@format color` |

### `SlideDepartmentProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `SlideDepartmentContent` | Conteúdo | `@title Conteúdo`; `@description Título e categorias.` |
| `layout` | `CarouselLayout` | Carrossel | `@title Carrossel`; `@description Quantidade, espaçamento e navegação.` |
| `image` | `SlideDepartmentImage` | Imagens | `@title Imagens`; `@description Proporção, arredondamento e ajuste.` |
| `style` | `SlideDepartmentStyle` | Estilo | `@title Estilo`; `@description Cores da seção.` |

### `SlideDepartmentComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `SlideDepartmentProps` | Configurações | `@title Configurações`; `@description Categorias, carrossel, imagens e estilo da seção.` |

### `ProductReviewsContent`

Conteudo do carrossel de avaliacoes de produtos.

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Titulo da secao | `@title Titulo da secao`; `@description Titulo exibido acima das avaliacoes.` |
| `reviews` | `ProductReview[]` | Avaliacoes | `@title Avaliacoes`; `@description Adicione os cards de produto que serao exibidos no carrossel.` |

### `ProductReviewsStyle`

Estilo visual das avaliacoes de produtos.

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor \| "transparent"` | Fundo da secao | `@title Fundo da secao`; `@description Use transparent para manter o fundo da pagina.`; `@format color` |
| `cardBackgroundColor` | `HexColor` | Fundo dos cards | `@title Fundo dos cards`; `@description Cor da superficie de cada avaliacao.`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@description Cor dos textos dos cards.`; `@format color` |
| `accentColor` | `HexColor` | Cor de destaque | `@title Cor de destaque`; `@description Cor das estrelas e elementos de destaque.`; `@format color` |
| `cardRadius` | `CssValue` | Arredondamento dos cards | `@title Arredondamento dos cards`; `@description Aceita valores CSS como 12px, 1rem ou 9999px.` |

### `ProductReviewsProps`

Configuracao completa de avaliacoes de produtos.

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `ProductReviewsContent` | Conteudo | `@title Conteudo`; `@description Titulo e lista de avaliacoes.` |
| `layout` | `CarouselLayout` | Carrossel | `@title Carrossel`; `@description Quantidade de cards e controles de navegacao.` |
| `style` | `ProductReviewsStyle` | Estilo | `@title Estilo`; `@description Cores e arredondamento da secao.` |

### `ProductReviewsComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ProductReviewsProps` | Configuracoes | `@title Configuracoes`; `@description Conteudo, carrossel e estilo das avaliacoes.` |

### `CustomerReviewsContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título da seção | `@title Título da seção`; `@description Título exibido ao lado dos depoimentos.` |
| `description` | `string` | Descrição da seção | `@title Descrição da seção`; `@description Texto de apoio exibido antes dos cards.` |
| `cta` | `Cta` | Chamada para ação | `@title Chamada para ação`; `@description Botão opcional para acessar uma página com mais depoimentos.` |
| `testimonials` | `Testimonial[]` | Depoimentos | `@title Depoimentos`; `@description Avaliações gerais da experiência com a loja, sem vínculo obrigatório a um produto.` |

### `CustomerReviewsStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor \| "transparent"` | Fundo da seção | `@title Fundo da seção`; `@description Cor de fundo da área de depoimentos.`; `@format color` |
| `cardBackgroundColor` | `HexColor` | Fundo dos cards | `@title Fundo dos cards`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `mutedColor` | `HexColor` | Cor do texto secundário | `@title Cor do texto secundário`; `@format color` |
| `accentColor` | `HexColor` | Cor de destaque | `@title Cor de destaque`; `@format color` |
| `borderColor` | `HexColor` | Cor das bordas | `@title Cor das bordas`; `@format color` |
| `ratingColor` | `HexColor` | Cor da avaliação | `@title Cor da avaliação`; `@format color` |
| `verifiedColor` | `HexColor` | Cor de cliente verificado | `@title Cor de cliente verificado`; `@format color` |
| `cardRadius` | `CssValue` | Arredondamento dos cards | `@title Arredondamento dos cards`; `@description Aceita unidades CSS, como 12px ou 1rem.` |

### `CustomerReviewsProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `CustomerReviewsContent` | Conteúdo | `@title Conteúdo`; `@description Título, descrição, CTA e depoimentos.` |
| `layout` | `CarouselLayout` | Carrossel | `@title Carrossel`; `@description Quantidade de cards, espaçamento, navegação e autoplay.` |
| `style` | `CustomerReviewsStyle` | Estilo | `@title Estilo`; `@description Cores e arredondamento dos cards.` |

### `CustomerReviewsComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `CustomerReviewsProps` | Configurações | `@title Configurações`; `@description Depoimentos institucionais, carrossel e aparência.` |

### `InstagramProfile`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `username` | `string` | Usuário | `@title Usuário`; `@description Nome exibido depois do símbolo`; `@ .` |
| `url` | `Url` | Link do perfil | `@title Link do perfil`; `@description URL do perfil oficial da loja.` |
| `newTab` | `boolean` | Abrir em nova aba | `@title Abrir em nova aba`; `@description Abre o perfil do Instagram em uma nova aba do navegador.` |
| `borderRadius` | `BorderRadius` | Arredondamento do destaque | `@title Arredondamento do destaque`; `@description Preset do tema ou medida CSS personalizada.` |

### `InstagramFeedContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título da seção | `@title Título da seção`; `@description Chamada exibida acima do perfil e das imagens.` |

### `InstagramFeedProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `layout` | `WidthLayout` | Largura | `@title Largura`; `@description Controla a largura do conteúdo interno.` |
| `content` | `InstagramFeedContent` | Conteúdo | `@title Conteúdo`; `@description Texto da seção.` |
| `profile` | `InstagramProfile` | Perfil | `@title Perfil`; `@description Dados do perfil que será divulgado.` |

### `InstagramFeedComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `InstagramFeedProps` | Configurações | `@title Configurações`; `@description Título, perfil, link e arredondamento do destaque.` |

### `ImageCarouselContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título da seção | `@title Título da seção`; `@description Título exibido acima do carrossel.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto de apoio opcional da seção.` |
| `images` | `ImageLink[]` | Imagens | `@title Imagens`; `@description Adicione imagens com link opcional. A seção é genérica e não representa necessariamente avaliações.` |

### `ImageCarouselImage`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `aspectRatio` | `CssValue` | Proporção | `@title Proporção`; `@description Exemplos: 1:1, 3:4 e 4:3.` |
| `objectFit` | `"cover" \| "contain"` | Ajuste da imagem | `@title Ajuste da imagem`; `@description "cover" preenche o espaço; "contain" preserva toda a imagem.` |
| `borderRadius` | `BorderRadius` | Arredondamento | `@title Arredondamento`; `@description Preset do tema ou medida CSS personalizada.` |

### `ImageCarouselStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor \| "transparent"` | Fundo da seção | `@title Fundo da seção`; `@description Cor de fundo da galeria.`; `@format color` |
| `titleColor` | `HexColor` | Cor do título | `@title Cor do título`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |

### `ImageCarouselProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `ImageCarouselContent` | Conteúdo | `@title Conteúdo`; `@description Título, descrição e imagens do carrossel.` |
| `layout` | `CarouselLayout` | Carrossel | `@title Carrossel`; `@description Quantidade de imagens, espaçamento, navegação e autoplay.` |
| `image` | `ImageCarouselImage` | Imagens | `@title Imagens`; `@description Proporção, ajuste e cantos das imagens.` |
| `style` | `ImageCarouselStyle` | Estilo | `@title Estilo`; `@description Cores da seção e dos textos.` |

### `ImageCarouselComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ImageCarouselProps` | Configurações | `@title Configurações`; `@description Carrossel reutilizável de imagens com links opcionais.` |

### `ImageTextContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Título principal do bloco.` |
| `text` | `string` | Texto | `@title Texto`; `@description Texto descritivo exibido ao lado da imagem.` |
| `cta` | `Cta` | Chamada para ação | `@title Chamada para ação`; `@description Botão opcional do bloco.` |

### `ImageTextImage`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `imageUrl` | `Url` | Imagem | `@title Imagem`; `@format imagepicker` |
| `imageAlt` | `string` | Texto alternativo | `@title Texto alternativo`; `@description Descrição da imagem para acessibilidade.` |
| `aspectRatio` | `CssValue` | Proporção | `@title Proporção`; `@description Exemplos: 1:1, 4:3 e 16:9.` |
| `objectFit` | `"cover" \| "contain"` | Ajuste da imagem | `@title Ajuste da imagem`; `@description "cover" preenche o espaço; "contain" preserva toda a imagem.` |

### `ImageTextLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `order` | `"normal" \| "reverse"` | Ordem do conteúdo | `@title Ordem do conteúdo`; `@description "normal" coloca texto antes da imagem; "reverse" inverte a ordem no desktop.` |
| `gap` | `number` | Espaço entre colunas | `@title Espaço entre colunas`; `@description Aceita unidades CSS, como 1rem ou 32px.` |
| `verticalPadding` | `number` | Espaçamento vertical | `@title Espaçamento vertical`; `@description Espaço interno vertical da seção.` |

### `ImageTextStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor \| "transparent"` | Fundo da seção | `@title Fundo da seção`; `@description Cor de fundo do bloco de imagem e texto.`; `@format color` |
| `titleColor` | `HexColor` | Cor do título | `@title Cor do título`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `buttonBackgroundColor` | `HexColor` | Fundo do botão | `@title Fundo do botão`; `@format color` |
| `buttonTextColor` | `HexColor` | Texto do botão | `@title Texto do botão`; `@format color` |
| `buttonBorderRadius` | `CssValue` | Arredondamento do botão | `@title Arredondamento do botão`; `@description Aceita unidades CSS.` |
| `imageBorderRadius` | `CssValue` | Arredondamento da imagem | `@title Arredondamento da imagem`; `@description Aceita unidades CSS.` |

### `ImageTextSectionProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `ImageTextContent` | Conteúdo | `@title Conteúdo`; `@description Título, texto e CTA opcional.` |
| `image` | `ImageTextImage` | Imagem | `@title Imagem`; `@description Imagem exibida no bloco.` |
| `layout` | `ImageTextLayout` | Layout | `@title Layout`; `@description Ordem, largura e espaçamento do bloco.` |
| `style` | `ImageTextStyle` | Estilo | `@title Estilo`; `@description Cores do fundo, textos e botão.` |

### `ImageTextSectionComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `ImageTextSectionProps` | Configurações | `@title Configurações`; `@description Bloco reutilizável de imagem, texto e CTA.` |

### `YoutubeVideoContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Título exibido acima do vídeo.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto de apoio do vídeo.` |
| `videoId` | `string` | ID do vídeo | `@title ID do vídeo`; `@description Informe apenas o ID do vídeo do YouTube, não a URL completa.` |

### `YoutubeVideoCover`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar capa | `@title Ativar capa`; `@description Exibe a imagem e o botão antes da reprodução.` |
| `imageUrl` | `Url` | Imagem da capa | `@title Imagem da capa`; `@format imagepicker` |
| `imageAlt` | `string` | Texto alternativo | `@title Texto alternativo`; `@description Descrição da capa para acessibilidade.` |
| `buttonLabel` | `string` | Texto do botão | `@title Texto do botão`; `@description Texto exibido sobre a capa.` |

### `YoutubeVideoPlayback`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `autoplay` | `boolean` | Reprodução automática | `@title Reprodução automática`; `@description Inicia o vídeo automaticamente quando permitido pelo navegador.` |
| `controls` | `boolean` | Mostrar controles | `@title Mostrar controles`; `@description Exibe os controles nativos do player do YouTube.` |
| `muted` | `boolean` | Iniciar sem som | `@title Iniciar sem som`; `@description Recomendado quando a reprodução automática estiver ativa.` |
| `loop` | `boolean` | Repetir vídeo | `@title Repetir vídeo`; `@description Reinicia o vídeo automaticamente ao chegar ao fim.` |

### `YoutubeVideoLayout`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `aspectRatio` | `CssValue` | Proporção | `@title Proporção`; `@description Exemplos: 16:9 e 4:3.` |
| `maxWidth` | `CssValue` | Largura máxima | `@title Largura máxima`; `@description Aceita unidades CSS ou 100%.` |
| `alignment` | `TextAlignment` | Alinhamento | `@title Alinhamento`; `@description Posiciona o vídeo dentro da área disponível.` |

### `YoutubeVideoStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor \| "transparent"` | Fundo da seção | `@title Fundo da seção`; `@description Cor de fundo da área do vídeo.`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |
| `playButtonBackgroundColor` | `HexColor` | Fundo do botão de reprodução | `@title Fundo do botão de reprodução`; `@format color` |
| `playButtonColor` | `HexColor` | Ícone do botão de reprodução | `@title Ícone do botão de reprodução`; `@format color` |

### `YoutubeVideoProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `YoutubeVideoContent` | Conteúdo | `@title Conteúdo`; `@description Dados do vídeo do YouTube. Este componente é para vídeos gerais da marca, não para vídeos vinculados a SKU.` |
| `cover` | `YoutubeVideoCover` | Capa | `@title Capa`; `@description Imagem e botão exibidos antes da reprodução.` |
| `playback` | `YoutubeVideoPlayback` | Reprodução | `@title Reprodução`; `@description Controles e comportamento do player.` |
| `layout` | `YoutubeVideoLayout` | Layout | `@title Layout`; `@description Largura, proporção e alinhamento do vídeo.` |
| `style` | `YoutubeVideoStyle` | Estilo | `@title Estilo`; `@description Fundo, botão e acabamento visual.` |

### `YoutubeVideoComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `YoutubeVideoProps` | Configurações | `@title Configurações`; `@description Vídeo geral do YouTube com capa opcional.` |

### `YoutubeShortItem`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título do short | `@title Título do short`; `@description Nome interno ou acessível do vídeo.` |
| `embedUrl` | `Url` | URL de incorporação | `@title URL de incorporação`; `@description Use a URL embed do YouTube Shorts.` |

### `YoutubeShortsContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Título da seção.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto de apoio da seção.` |
| `channelLabel` | `string` | Texto do canal | `@title Texto do canal`; `@description Chamada que aparece ao lado do CTA.` |
| `channelCta` | `string` | Texto do CTA do canal | `@title Texto do CTA do canal`; `@description Texto do botão que leva ao canal.` |
| `channelUrl` | `Url` | Link do canal | `@title Link do canal`; `@description URL do canal ou da página de vídeos.` |
| `videos` | `YoutubeShortItem[]` | Shorts | `@title Shorts`; `@description Lista de vídeos curtos incorporados.` |

### `YoutubeShortsStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundImage` | `Url` | Imagem de fundo | `@title Imagem de fundo`; `@format imagepicker` |
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `titleColor` | `HexColor` | Cor do título | `@title Cor do título`; `@format color` |
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `accentColor` | `HexColor` | Cor de destaque | `@title Cor de destaque`; `@format color` |
| `videoHeight` | `CssValue` | Altura dos vídeos | `@title Altura dos vídeos`; `@description Aceita unidades CSS, como 480px ou 30rem.` |

### `YoutubeShortsProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `content` | `YoutubeShortsContent` | Conteúdo | `@title Conteúdo`; `@description Título, CTA do canal e vídeos.` |
| `layout` | `CarouselLayout` | Carrossel | `@title Carrossel`; `@description Quantidade de shorts, espaçamento e navegação.` |
| `style` | `YoutubeShortsStyle` | Estilo | `@title Estilo`; `@description Fundo, textos e altura dos vídeos.` |

### `YoutubeShortsComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `YoutubeShortsProps` | Configurações | `@title Configurações`; `@description Carrossel de Shorts com chamada para o canal.` |

### `FloatingSocialLink`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar atalho | `@title Ativar atalho`; `@description Mostra ou oculta este botão social.` |
| `url` | `Url` | Link | `@title Link`; `@description URL completa do perfil ou atendimento.` |
| `label` | `string` | Texto acessível | `@title Texto acessível`; `@description Descrição anunciada por leitores de tela.` |

### `FloatingScrollTop`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar voltar ao topo | `@title Ativar voltar ao topo`; `@description Mostra ou oculta o botão de rolagem suave.` |
| `label` | `string` | Texto acessível | `@title Texto acessível`; `@description Descrição do botão para leitores de tela.` |
| `showAfter` | `number` | Exibir após rolagem | `@title Exibir após rolagem`; `@description Quantidade de pixels rolados antes de mostrar o botão.` |
| `duration` | `number` | Duração da rolagem | `@title Duração da rolagem`; `@description Tempo em milissegundos da animação até o topo.` |

### `FloatingSocialContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `whatsapp` | `FloatingSocialLink` | WhatsApp | `@title WhatsApp`; `@description Atalho de atendimento pelo WhatsApp.` |
| `instagram` | `FloatingSocialLink` | Instagram | `@title Instagram`; `@description Atalho para o Instagram da loja.` |
| `tiktok` | `FloatingSocialLink` | TikTok | `@title TikTok`; `@description Atalho para o TikTok da loja.` |
| `scrollTop` | `FloatingScrollTop` | Voltar ao topo | `@title Voltar ao topo`; `@description Botão exibido depois de uma determinada rolagem.` |

### `FloatingSocialPositionValue`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `side` | `"left" \| "right"` | Lado | `@title Lado`; `@description Define em qual lateral os botões serão fixados.` |
| `x` | `CssValue` | Distância horizontal | `@title Distância horizontal`; `@description Aceita unidades CSS, como 1rem ou 24px.` |
| `y` | `CssValue` | Distância vertical | `@title Distância vertical`; `@description Aceita unidades CSS, como 1rem ou 24px.` |

### `FloatingSocialPosition`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `desktop` | `FloatingSocialPositionValue` | Desktop | `@title Desktop`; `@description Posição em telas grandes.` |
| `mobile` | `FloatingSocialPositionValue` | Mobile | `@title Mobile`; `@description Posição em telas pequenas.` |

### `FloatingSocialStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `buttonSize` | `CssValue` | Tamanho dos botões | `@title Tamanho dos botões`; `@description Aceita unidades CSS, como 48px ou 3rem.` |
| `gap` | `CssValue` | Espaço entre botões | `@title Espaço entre botões`; `@description Aceita unidades CSS.` |
| `whatsappBackgroundColor` | `HexColor` | Fundo do WhatsApp | `@title Fundo do WhatsApp`; `@format color` |
| `instagramBackgroundColor` | `HexColor` | Fundo do Instagram | `@title Fundo do Instagram`; `@format color` |
| `tiktokBackgroundColor` | `HexColor` | Fundo do TikTok | `@title Fundo do TikTok`; `@format color` |
| `scrollTopBackgroundColor` | `HexColor` | Fundo de voltar ao topo | `@title Fundo de voltar ao topo`; `@format color` |
| `iconColor` | `HexColor` | Cor dos ícones | `@title Cor dos ícones`; `@format color` |

### `FloatingSocialAnimation`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `pulse` | `boolean` | Efeito pulsante | `@title Efeito pulsante`; `@description Ativa a animação de pulso nos atalhos sociais.` |
| `speed` | `number` | Velocidade da animação | `@title Velocidade da animação`; `@description Intervalo em milissegundos.` |

### `FloatingSocialsProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar redes flutuantes | `@title Ativar redes flutuantes`; `@description Mostra ou oculta o conjunto de atalhos.` |
| `content` | `FloatingSocialContent` | Links | `@title Links`; `@description Atalhos sociais e botão de voltar ao topo.` |
| `position` | `FloatingSocialPosition` | Posição | `@title Posição`; `@description Controle independente para desktop e mobile.` |
| `style` | `FloatingSocialStyle` | Estilo | `@title Estilo`; `@description Tamanho, espaçamento e cores dos atalhos.` |
| `animation` | `FloatingSocialAnimation` | Animação | `@title Animação`; `@description Configura o efeito pulsante.` |

### `FloatingSocialsComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `FloatingSocialsProps` | Configurações | `@title Configurações`; `@description Redes sociais, voltar ao topo, posição e animação.` |

### `CouponBarContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `highlight` | `string` | Destaque | `@title Destaque`; `@description Texto inicial em maior evidência.` |
| `message` | `string` | Mensagem | `@title Mensagem`; `@description Texto complementar da campanha.` |
| `code` | `string` | Cupom | `@title Cupom`; `@description Código que será copiado.` |
| `copyButtonText` | `string` | Texto para copiar | `@title Texto para copiar`; `@description Texto exibido antes da cópia.` |
| `copiedText` | `string` | Texto após copiar | `@title Texto após copiar`; `@description Feedback exibido depois que o código for copiado.` |

### `CouponBarStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `backgroundColor` | `HexColor` | Fundo | `@title Fundo`; `@format color` |
| `textColor` | `HexColor` | Texto | `@title Texto`; `@format color` |
| `highlightColor` | `HexColor` | Destaque | `@title Destaque`; `@format color` |
| `borderColor` | `HexColor` | Borda | `@title Borda`; `@format color` |
| `codeBackgroundColor` | `HexColor` | Fundo do código | `@title Fundo do código`; `@format color` |
| `codeTextColor` | `HexColor` | Texto do código | `@title Texto do código`; `@format color` |
| `buttonBackgroundColor` | `HexColor` | Fundo do botão | `@title Fundo do botão`; `@format color` |
| `buttonTextColor` | `HexColor` | Texto do botão | `@title Texto do botão`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `CouponBarProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar faixa | `@title Ativar faixa`; `@description Mostra ou oculta a faixa de cupom horizontal.` |
| `content` | `CouponBarContent` | Conteúdo | `@title Conteúdo`; `@description Textos e código da campanha.` |
| `layout` | `WidthLayout` | Largura | `@title Largura`; `@description Controle da área interna da faixa.` |
| `style` | `CouponBarStyle` | Estilo | `@title Estilo`; `@description Cores e arredondamento da faixa.` |

### `CouponBarComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `CouponBarProps` | Configurações | `@title Configurações`; `@description Faixa horizontal com cupom copiável.` |

### `FloatingCouponContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `tabText` | `string` | Texto da aba | `@title Texto da aba`; `@description Texto vertical da aba recolhida.` |
| `primaryText` | `string` | Texto principal | `@title Texto principal`; `@description Chamada exibida no painel aberto.` |
| `discountText` | `string` | Desconto | `@title Desconto`; `@description Destaque do benefício, como 5% OFF.` |
| `description` | `string` | Descrição | `@title Descrição`; `@description Texto de apoio do cupom.` |
| `couponLabel` | `string` | Rótulo do cupom | `@title Rótulo do cupom`; `@description Texto que identifica o código no painel aberto.` |
| `couponCode` | `string` | Código do cupom | `@title Código do cupom`; `@description Código que a pessoa copiará no painel aberto.` |
| `copySuccessText` | `string` | Mensagem de sucesso | `@title Mensagem de sucesso`; `@description Feedback mostrado após copiar.` |

### `FloatingCouponPosition`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `side` | `"left" \| "right"` | Lado da tela | `@title Lado da tela`; `@description Define se a aba fica à esquerda ou à direita.` |

### `FloatingCouponStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `tabBackgroundColor` | `HexColor` | Fundo da aba | `@title Fundo da aba`; `@format color` |
| `tabTextColor` | `HexColor` | Texto da aba | `@title Texto da aba`; `@format color` |
| `panelBackgroundColor` | `HexColor` | Fundo do painel | `@title Fundo do painel`; `@format color` |
| `panelTextColor` | `HexColor` | Texto do painel | `@title Texto do painel`; `@format color` |
| `primaryTextColor` | `HexColor` | Cor do texto principal | `@title Cor do texto principal`; `@format color` |
| `discountTextColor` | `HexColor` | Cor do desconto | `@title Cor do desconto`; `@format color` |
| `couponBackgroundColor` | `HexColor` | Fundo do código | `@title Fundo do código`; `@format color` |
| `couponTextColor` | `HexColor` | Texto do código | `@title Texto do código`; `@format color` |
| `accentColor` | `HexColor` | Cor de destaque | `@title Cor de destaque`; `@format color` |
| `borderRadius` | `CssValue` | Arredondamento | `@title Arredondamento`; `@description Aceita unidades CSS.` |

### `FloatingCouponProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar cupom flutuante | `@title Ativar cupom flutuante`; `@description Mostra ou oculta a aba lateral em todas as páginas.` |
| `content` | `FloatingCouponContent` | Conteúdo | `@title Conteúdo`; `@description Aba, textos e código copiável.` |
| `position` | `FloatingCouponPosition` | Posição | `@title Posição`; `@description Lateral onde a aba ficará fixada.` |
| `style` | `FloatingCouponStyle` | Estilo | `@title Estilo`; `@description Cores e acabamento do painel.` |

### `FloatingCouponComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `FloatingCouponProps` | Configurações | `@title Configurações`; `@description Cupom lateral recolhível com cópia e animação.` |

### `BusinessHour`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `day` | `string` | Dia ou período | `@title Dia ou período`; `@description Exemplo: Segunda a Sexta.` |
| `time` | `string` | Horário | `@title Horário`; `@description Exemplo: 08:00 - 18:00 ou Fechado.` |

### `BusinessHoursContent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `title` | `string` | Título | `@title Título`; `@description Título exibido na área de contato.` |
| `hours` | `BusinessHour[]` | Horários | `@title Horários`; `@description Dias e horários de atendimento.` |

### `BusinessHoursStyle`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `textColor` | `HexColor` | Cor do texto | `@title Cor do texto`; `@format color` |
| `titleColor` | `HexColor` | Cor do título | `@title Cor do título`; `@format color` |

### `BusinessHoursProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar horário de atendimento | `@title Ativar horário de atendimento`; `@description Mostra ou oculta os horários na área de contato.` |
| `content` | `BusinessHoursContent` | Conteúdo | `@title Conteúdo`; `@description Título e horários que serão exibidos no contato.` |
| `style` | `BusinessHoursStyle` | Estilo | `@title Estilo`; `@description Cores do título e dos horários.` |

### `BusinessHoursComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `BusinessHoursProps` | Configurações | `@title Configurações`; `@description Horário de atendimento reutilizado nos headers e footers.` |

### `PurchaseGridProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar grade de compra | `@title Ativar grade de compra`; `@description Substitui as opções e a compra nativa por uma grade de SKUs compatíveis na página do produto.` |
| `grid` | `{ single: Array<{ title: string }>; multiple: Array<{ title: [string, string] }>; }` | Grades | `@title Grades`; `@description Nomes de atributos para grades com uma ou duas opções.` |
| `param` | `{ productType: string[] }` | Tipos de produto | `@title Tipos de produto`; `@description Tipos de produto nos quais a grade pode ser usada.` |
| `payment` | `{ deposit: { percent: number } }` | Pagamento | `@title Pagamento`; `@description Percentual de desconto para pagamento via depósito.` |

### `PurchaseGridComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `PurchaseGridProps` | Configurações | `@title Configurações`; `@description Critérios de compatibilidade e condições da grade de compra.` |

### `PurchaseLimitsRule`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `productCode` | `string` | Código do produto | `@title Código do produto`; `@description Código do produto usado para associar as regras aos SKUs.` |
| `limit` | `number` | Limite de compra | `@title Limite de compra`; `@description Quantidade máxima permitida para cada SKU durante a janela de 24 horas.`; `@minimum 1` |
| `stockReserve` | `number` | Reserva mínima de estoque | `@title Reserva mínima de estoque`; `@description Bloqueia a compra quando o estoque disponível do SKU for menor ou igual a este valor.`; `@minimum 0` |

### `PurchaseLimitsProps`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `enabled` | `boolean` | Ativar limites de compra | `@title Ativar limites de compra`; `@description Aplica os limites configurados na página do produto e no carrinho.` |
| `products` | `PurchaseLimitsRule[]` | Regras por produto | `@title Regras por produto`; `@description Configure um limite e uma reserva mínima para cada código de produto.` |

### `PurchaseLimitsComponent`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `props` | `PurchaseLimitsProps` | Configurações | `@title Configurações`; `@description Limites de compra e reserva mínima de estoque por produto.` |

### `GlobalComponentsConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `purchaseLimits` | `PurchaseLimitsComponent` | Limites de compra | `@title Limites de compra`; `@description Limita quantidade por produto e reserva mínima de estoque.` |
| `purchaseGrid` | `PurchaseGridComponent` | Grade de compra | `@title Grade de compra`; `@description Grade de seleção de quantidades por SKU na página do produto.` |
| `minicartBenefits` | `MinicartBenefitsComponent` | Benefícios do minicart | `@title Benefícios do minicart`; `@description Metas de frete grátis e brinde exibidas no carrinho lateral.` |
| `announcementBar` | `AnnouncementBarComponent` | Tarja superior | `@title Tarja superior`; `@description Mensagens exibidas acima do header.` |
| `benefitsBar` | `BenefitsBarComponent` | Tarja de benefícios | `@title Tarja de benefícios`; `@description Benefícios como frete, pagamento e suporte.` |
| `promotionShowcase` | `PromotionShowcaseComponent` | Vitrine promocional | `@title Vitrine promocional`; `@description Campanha com contador e produtos da categoria de promoções. As datas usam YYYY-MM-DDTHH:mm:ss.` |
| `productCardCountdown` | `ProductCardCountdownComponent` | Contador nos produtos | `@title Contador nos produtos`; `@description Campanhas associadas a SKUs. Use * no SKU para aplicar a todos os produtos.` |
| `productCardBadges` | `ProductCardBadgesComponent` | Selos personalizados | `@title Selos personalizados`; `@description Cadastre vários selos e associe cada um a SKUs. Use * no SKU para aplicar a todos os produtos.` |
| `productCardVideos` | `ProductCardVideosComponent` | Vídeos nos cards | `@title Vídeos nos cards`; `@description Associe vídeos MP4 a SKUs para substituir a imagem nas vitrines e na PDP.` |
| `productSizeGuides` | `ProductSizeGuidesComponent` | Tabelas de medidas | `@title Tabelas de medidas`; `@description Associe uma imagem e SKUs para exibir um guia de medidas na PDP.` |
| `productCoupon` | `ProductCouponComponent` | Cupom na página de produto | `@title Cupom na página de produto`; `@description Exibe e copia um cupom apenas nos produtos associados aos SKUs configurados.` |
| `faq` | `FaqComponent` | Perguntas frequentes | `@title Perguntas frequentes`; `@description Seção de dúvidas em formato sanfona, sem vínculo com produtos.` |
| `scrollBar` | `ScrollBarComponent` | Barra rolante | `@title Barra rolante`; `@description Mensagens em movimento contínuo, indicada para avisos curtos e campanhas.` |
| `quadBannerGrid` | `QuadBannerGridComponent` | Grid de banners | `@title Grid de banners`; `@description Grade de banners promocionais com imagens desktop e mobile opcionais.` |
| `slideDepartment` | `SlideDepartmentComponent` | Departamentos em carrossel | `@title Departamentos em carrossel`; `@description Categorias navegáveis com imagem, título e link.` |
| `productReviews` | `ProductReviewsComponent` | Avaliações de produtos | `@title Avaliações de produtos`; `@description Reviews manuais ligados a produtos específicos, diferentes dos depoimentos gerais da loja.` |
| `customerReviews` | `CustomerReviewsComponent` | Avaliações de clientes | `@title Avaliações de clientes`; `@description Depoimentos institucionais sobre a experiência com a loja, sem vínculo obrigatório com produtos.` |
| `instagramFeed` | `InstagramFeedComponent` | Instagram | `@title Instagram`; `@description Chamada final para seguir o perfil da loja.` |
| `imageCarousel` | `ImageCarouselComponent` | Carrossel de imagens | `@title Carrossel de imagens`; `@description Galeria reutilizável de imagens com links opcionais para campanhas, avaliações ou conteúdo visual.` |
| `imageTextSection` | `ImageTextSectionComponent` | Imagem e texto | `@title Imagem e texto`; `@description Bloco editorial reutilizável com título, texto, imagem e CTA opcional.` |
| `youtubeVideo` | `YoutubeVideoComponent` | Vídeo do YouTube | `@title Vídeo do YouTube`; `@description Vídeo geral da marca com capa opcional; não é o componente de vídeo associado a SKU.` |
| `youtubeShorts` | `YoutubeShortsComponent` | Shorts do YouTube | `@title Shorts do YouTube`; `@description Carrossel de vídeos curtos com chamada para o canal.` |
| `floatingSocials` | `FloatingSocialsComponent` | Redes sociais flutuantes | `@title Redes sociais flutuantes`; `@description Atalhos de WhatsApp, Instagram, TikTok e botão de voltar ao topo.` |
| `couponBar` | `CouponBarComponent` | Faixa de cupom | `@title Faixa de cupom`; `@description Cupom horizontal copiável para campanhas.` |
| `floatingCoupon` | `FloatingCouponComponent` | Cupom flutuante | `@title Cupom flutuante`; `@description Aba lateral recolhível com painel e cópia de cupom.` |
| `businessHours` | `BusinessHoursComponent` | Horário de atendimento | `@title Horário de atendimento`; `@description Horários reutilizados nas áreas de contato dos headers e footers.` |

### `PagesConfig`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `home` | `Array<Record<string, unknown>>` | Home | `@title Home`; `@description Lista de blocos configurados na página inicial.`; `@uiHidden true` |

### `Props`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `settings` | `SettingsConfig` | Configurações | `@title Configurações`; `@description Layouts, tema, vitrines e página de produto.`; `@uiOrder 10` |
| `globals` | `GlobalComponentsConfig` | Componentes globais | `@title Componentes globais`; `@description Componentes disponíveis para as páginas do tema.`; `@uiWidget component-manager`; `@uiOrder 20` |
| `pages` | `PagesConfig` | Páginas | `@title Páginas`; `@description Blocos das páginas customizadas do tema.`; `@uiOrder 30`; `@uiHidden true` |


## `themes/tray-premium/props.ts`

### `Props`

| Campo | Tipo TypeScript | Título | Detalhes e opções |
|---|---|---|---|
| `settings` | `{ theme: {} }` |  |  |
| `globals` | `Record<string, unknown>` |  |  |
| `pages` | `Record<string, unknown>` |  |  |

