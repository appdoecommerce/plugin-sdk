# Guia de Props para Desenvolvedores

Este guia documenta como criar e configurar props para plugins do App do E-commerce.

## Índice

- [Conceitos Básicos](#conceitos-básicos)
- [Anotações JSDoc](#anotações-jsdoc)
- [Loaders via Props](#loaders-via-props)
- [Tipos de Dados](#tipos-de-dados)
- [Formatos Especiais](#formatos-especiais)
- [Estruturas Complexas](#estruturas-complexas)
- [Validações](#validações)
- [Valores Padrão](#valores-padrão)
- [Exemplos Práticos](#exemplos-práticos)

---

## Conceitos Básicos

As props de um plugin são definidas no arquivo `props.ts` usando interfaces TypeScript. Essas interfaces são convertidas automaticamente em JSON Schema para validação e geração de formulários.

### Estrutura Básica

```typescript
/**
 * Props interface for meu-plugin plugin
 */
export interface Props {
  /**
   * Enable or disable the component
   * 
   * @title Ativar Componente
   * @description Mostrar ou ocultar o componente na página
   * @default true
   */
  ativar: boolean
}
```

### Arquitetura

```
props.ts (TypeScript Interface)
    ↓
schema.json (JSON Schema)
    ↓
Formulário de Configuração
```

---

## Anotações JSDoc

As anotações JSDoc são usadas para adicionar metadados às propriedades das props. Todas as anotações devem estar dentro do comentário JSDoc acima da propriedade.

### Anotações Obrigatórias

#### `@title`
Define o título exibido no formulário de configuração.

```typescript
/**
 * @title Nome do Produto
 */
nome: string
```

#### `@description`
Descreve o propósito da propriedade (aparece como hint/tooltip).

```typescript
/**
 * @title Cor do Fundo
 * @description Cor de fundo do componente
 */
corDoFundo: string
```

### Anotações Opcionais

#### `@default`
Define o valor padrão da propriedade.

```typescript
/**
 * @title Título
 * @default "Meu Título"
 */
titulo: string

/**
 * @title Quantidade
 * @default 5
 */
quantidade: number

/**
 * @title Ativo
 * @default true
 */
ativo: boolean
```

#### `@format`
Especifica um formato especial para o campo (ver [Formatos Especiais](#formatos-especiais)).

```typescript
/**
 * @title Cor Principal
 * @format color
 */
cor: string

/**
 * @title Data de Início
 * @format date
 */
data: string

/**
 * @title Imagem do Banner
 * @format imagepicker
 */
imagem: string
```

#### `@minimum` / `@maximum`
Define valores mínimos e máximos para números.

```typescript
/**
 * @title Nota
 * @minimum 0
 * @maximum 5
 */
nota: number

/**
 * @title Idade
 * @minimum 18
 */
idade: number
```

#### `@TJS-type`
Força um tipo específico no JSON Schema (útil para inteiros).

```typescript
/**
 * @title Quantidade de Itens
 * @TJS-type integer
 * @minimum 1
 * @default 3
 */
quantidade: number
```

---

## Loaders via Props

O SDK suporta declarar botões de loader diretamente no `props.ts`. O `schema.json` é gerado automaticamente a partir dessas anotações.

### Tags de Loader

#### `@loaderType`
Define o tipo do loader no editor.

Valores suportados:
- `oauth`
- `action`
- `form`

#### `@loaderName`
Define qual função em `loaders.ts` será executada.

#### `@requiresConfirmation` (opcional)
Quando `true`, pede confirmação antes de executar.

### Exemplo Completo

```typescript
export interface Props {
  /**
   * @title Conectar Instagram
   * @description Clique para conectar. O callback finaliza automaticamente.
   * @loaderType oauth
   * @loaderName connectInstagram
   */
  connectInstagram: string

  /**
   * @title Sincronizar Feed
   * @description Busca posts recentes do Instagram
   * @loaderType action
   * @loaderName syncInstagramFeed
   * @requiresConfirmation true
   */
  syncFeed: string
}
```

### Como gerar e publicar

```bash
appecom scheme:generate meu-plugin
appecom plugin:build meu-plugin
appecom plugin:deploy meu-plugin --force
appecom scheme:upload meu-plugin
```

### Regras importantes

- A fonte de verdade do schema deve ser o `props.ts`.
- Evite editar `schema.json` manualmente para campos de loader.
- O `plugin:build` já regenera `schema.json` baseado no `props.ts`.
- Mantenha nomes de `@loaderName` iguais aos exports em `loaders.ts`.

---

## Tipos de Dados

### String

```typescript
/**
 * @title Nome
 * @description Nome do usuário
 * @default "João Silva"
 */
nome: string
```

### Number

```typescript
/**
 * @title Preço
 * @description Preço do produto em reais
 * @default 99.90
 */
preco: number

/**
 * @title Quantidade
 * @TJS-type integer
 * @minimum 1
 * @default 1
 */
quantidade: number
```

### Boolean

```typescript
/**
 * @title Exibir Título
 * @description Mostrar ou ocultar o título
 * @default true
 */
exibirTitulo: boolean
```

### Enum (Opções Fixas)

```typescript
/**
 * @title Tamanho
 * @description Tamanho do componente
 * @default "medium"
 */
tamanho: "small" | "medium" | "large"

/**
 * @title Posição
 * @description Posição de inserção no DOM
 * @default "beforeend"
 */
posicao: "beforebegin" | "afterbegin" | "beforeend" | "afterend"
```

### Array

```typescript
/**
 * @title Tags
 * @description Lista de tags
 */
tags: string[]

/**
 * @title Produtos
 * @description Lista de produtos
 */
produtos: Product[] // Onde Product é uma interface definida
```

### Object (Interface Aninhada)

```typescript
export interface ColorConfig {
  /**
   * @title Cor do Texto
   * @format color
   * @default "#000000"
   */
  texto: string

  /**
   * @title Cor do Fundo
   * @format color
   * @default "#ffffff"
   */
  fundo: string
}

export interface Props {
  /**
   * @title Configurações de Cores
   * @description Define as cores do componente
   */
  cores: ColorConfig
}
```

---

## Formatos Especiais

### Color Picker (`@format color`)

Exibe um seletor de cores visual.

```typescript
/**
 * @title Cor Principal
 * @description Cor primária do componente
 * @format color
 * @default "#007bff"
 */
corPrincipal: string
```

### Date Picker (`@format date`)

Exibe um seletor de data.

```typescript
/**
 * @title Data de Publicação
 * @description Data de publicação do conteúdo
 * @format date
 */
dataPublicacao: string
```

### Image Picker (`@format imagepicker`)

Exibe um seletor de imagens com upload.

```typescript
/**
 * @title Imagem de Fundo
 * @description Imagem de fundo do banner
 * @format imagepicker
 */
imagemFundo: string
```

### Video Picker (`@format videopicker`)

Exibe upload de vídeo MP4. O arquivo é validado no servidor e pode ter até 20 MB.

```typescript
/**
 * @title Vídeo do produto
 * @format videopicker
 */
video: string
```

### Textarea (`@format textarea`)

Exibe um campo de texto multilinha, sem formatação HTML.

```typescript
/** @title Resumo */
/** @format textarea */
resumo: string
```

### Rich text (`@format richtext`)

Exibe o `RichTextEditor` existente no editor do painel. O valor salvo é uma string HTML sanitizada; o plugin ou tema decide como renderizá-la. O editor oferece negrito, itálico, tachado, títulos, listas, citação e links. Nos editores de plugin e tema, também permite enviar imagens inline para o R2 (JPEG, PNG, WebP ou GIF, até 5 MB).

Use esse campo em um objeto ou array tipado quando quiser modelar artigos, páginas ou outros conteúdos editoriais. O SDK não cria um CMS nem define campos como slug ou autor: o desenvolvedor define essa estrutura em `props.ts`.

```typescript
export interface BlogPost {
  /**
   * @title Título
   */
  title: string

  /**
   * @title Resumo
   * @format textarea
   */
  summary: string

  /**
   * @title Capa
   * @format imagepicker
   */
  cover: string

  /**
   * @title Conteúdo do artigo
   * @format richtext
   */
  body: string
}

export interface Props {
  /**
   * @title Artigos
   */
  posts: BlogPost[]
}
```

Para temas, coloque os valores iniciais dos artigos em `clean-scheme.json`; o painel usa esse arquivo como configuração inicial da loja. Para plugins, defina os valores iniciais com `@default` quando aplicável.

Formatos especiais reconhecidos pelo painel: `color`, `date`, `textarea`, `imagepicker`, `videopicker` e `richtext`. Campos sem formato especial usam controles de texto, número, booleano, enumeração ou estrutura conforme o tipo TypeScript.

Uploads de imagem aceitam JPEG, PNG, WebP e GIF até 5 MB. Uploads de vídeo aceitam MP4 até 20 MB. O servidor verifica o conteúdo enviado e só aceita arquivos da própria conta e instalação na exclusão.

### Atualizando um tema já instalado

Ao testar ou atualizar uma versão, o painel mescla o `clean-scheme.json` com a configuração salva da loja:

- O padrão do `clean-scheme.json` **nunca sobrescreve** o que o lojista preencheu (imagens, vídeos, textos), nem quando o padrão é `null`. Mesmo assim, prefira `""` (ou um valor neutro) a `null` em campos de mídia.
- Campos novos entram com o padrão; itens de listas já salvas recebem as chaves novas, sem perder os valores atuais. O primeiro item da lista no `clean-scheme.json` é o modelo para os campos novos.
- **Campos renomeados ou movidos não são migrados**: o valor antigo (inclusive imagem) é descartado. Evite renomear campos em uso; se precisar, migre o valor manualmente.
- Republicar a **mesma versão** regrava o padrão no lugar. Para mudar defaults de forma previsível, publique uma versão nova.

### Widgets de tema

Os metadados abaixo controlam a apresentação do schema de tema no painel:

- `@uiHidden true`: oculta um campo interno do formulário.
- `@uiOrder 10`: define a ordem do campo ou seção.
- `@uiWidget component-manager`: apresenta as propriedades como componentes globais gerenciáveis.
- `@uiWidget variants` junto com `@uiSelector caminho.do.seletor`: mostra variantes e exibe as opções da variante selecionada.
- `@uiSelector caminho`: indica qual propriedade escolhe uma variante.
- `@uiItemTitle campo`: em uma propriedade do tipo lista, define qual campo do item é usado como título na lista do painel (veja abaixo).

#### Título dos itens de lista (`@uiItemTitle`)

No painel, cada item de uma lista aparece como `1. Título` (com miniatura quando o item tem uma imagem). Sem configuração, o painel escolhe o título sozinho: o primeiro campo de texto legível entre `title`, `titulo`, `name`, `nome`, `label`, `headline`, `text`, `texto`, `message`, `question`, `description` (e variações), ou o primeiro texto que não seja URL de imagem/link. Se nada servir, mostra "Item sem título".

Quando a detecção automática escolher o campo errado, indique o campo na **propriedade da lista**:

```ts
export interface Props {
  /**
   * Banners do carrossel
   * @uiItemTitle headline
   */
  banners: Array<{ headline: string; link: string; image: string }>;
}
```

Regras:
- O valor é o nome de um campo do item (não um caminho). Em listas de textos simples (`string[]`) não é necessário.
- Vale para temas e plugins, inclusive listas dentro de itens.
- HTML é removido e textos longos são cortados no painel; o valor salvo não muda.
- Depois de alterar, rode `appecom scheme:generate <plugin>` e `scheme:upload` (ou `theme:publish`).

O catálogo completo das props e componentes ativos, incluindo seus tipos, opções, formatos e metadados, fica em [COMPONENT-CATALOG.md](COMPONENT-CATALOG.md). Regenere depois de mudar `props.ts` com `npm run docs:catalog`.

---

## Estruturas Complexas

### Objetos Aninhados

Use interfaces separadas para organizar configurações complexas.

```typescript
export interface InsertionConfig {
  /**
   * @title Seletor CSS
   * @description Classe ou ID do elemento alvo
   * @default ".product-details"
   */
  seletor: string

  /**
   * @title Posição
   * @description Posição relativa ao elemento
   * @default "beforeend"
   */
  posicao: "beforebegin" | "afterbegin" | "beforeend" | "afterend"
}

export interface Props {
  /**
   * @title Configuração de Inserção
   * @description Define onde o plugin será inserido
   */
  insercao: InsertionConfig
}
```

### Arrays de Objetos

Ideal para listas dinâmicas de itens.

```typescript
export interface Tab {
  /**
   * @title Nome da Aba
   * @description Título exibido na aba
   */
  nome: string

  /**
   * @title Conteúdo
   * @description Conteúdo HTML da aba
   */
  conteudo: string
}

export interface Props {
  /**
   * @title Abas
   * @description Lista de abas do componente
   */
  abas: Tab[]
}
```

### Arrays Aninhados

```typescript
export interface Product {
  /**
   * @title Nome do Produto
   */
  nome: string

  /**
   * @title Abas
   * @description Abas específicas deste produto
   */
  abas: Tab[]
}

export interface Props {
  /**
   * @title Produtos
   * @description Lista de produtos com suas abas
   */
  produtos: Product[]
}
```

---

## Validações

### Valores Mínimos e Máximos

```typescript
/**
 * @title Avaliação
 * @description Nota de 1 a 5 estrelas
 * @TJS-type integer
 * @minimum 1
 * @maximum 5
 * @default 5
 */
avaliacao: number
```

### Propriedades Opcionais

Use `?` para tornar uma propriedade opcional.

```typescript
export interface Props {
  /**
   * @title Título (Obrigatório)
   */
  titulo: string

  /**
   * @title Subtítulo (Opcional)
   */
  subtitulo?: string
}
```

### Enums para Validação

```typescript
/**
 * @title Modo de Exibição
 * @description Como o conteúdo será exibido
 * @default "grid"
 */
modo: "grid" | "list" | "carousel"
```

---

## Valores Padrão

### Valores Primitivos

```typescript
/**
 * @title Ativo
 * @default true
 */
ativo: boolean

/**
 * @title Título
 * @default "Meu Título"
 */
titulo: string

/**
 * @title Quantidade
 * @default 10
 */
quantidade: number
```

### Valores Padrão em Objetos

Defina valores padrão nas propriedades individuais:

```typescript
export interface ColorConfig {
  /**
   * @title Cor do Texto
   * @format color
   * @default "#333333"
   */
  corTexto: string

  /**
   * @title Cor do Fundo
   * @format color
   * @default "#ffffff"
   */
  corFundo: string
}
```

### Valores Padrão em Arrays (via Schema)

Para arrays, os valores padrão devem ser definidos no `schema.json`:

```json
{
  "properties": {
    "produtos": {
      "type": "array",
      "items": { "$ref": "#/definitions/Product" },
      "default": [
        {
          "nome": "Produto Exemplo",
          "preco": 99.90
        }
      ]
    }
  }
}
```

---

## Exemplos Práticos

### Exemplo 1: Plugin de Banner Simples

```typescript
export interface Props {
  /**
   * @title Ativar Banner
   * @description Exibir ou ocultar o banner
   * @default true
   */
  ativo: boolean

  /**
   * @title Título
   * @description Título do banner
   * @default "Bem-vindo!"
   */
  titulo: string

  /**
   * @title Imagem de Fundo
   * @description Imagem de fundo do banner
   * @format imagepicker
   */
  imagemFundo: string

  /**
   * @title Cor do Texto
   * @description Cor do texto do banner
   * @format color
   * @default "#ffffff"
   */
  corTexto: string
}
```

### Exemplo 2: Plugin de Avaliações

```typescript
export interface Review {
  /**
   * @title Autor
   * @description Nome do autor da avaliação
   */
  autor: string

  /**
   * @title Nota
   * @description Nota de 1 a 5 estrelas
   * @TJS-type integer
   * @minimum 1
   * @maximum 5
   * @default 5
   */
  nota: number

  /**
   * @title Comentário
   * @description Texto da avaliação
   */
  comentario: string

  /**
   * @title Foto (Opcional)
   * @description Foto do autor
   * @format imagepicker
   */
  foto?: string

  /**
   * @title Data
   * @description Data da avaliação
   * @format date
   */
  data?: string
}

export interface Props {
  /**
   * @title Título
   * @description Título da seção
   * @default "Avaliações dos Clientes"
   */
  titulo: string

  /**
   * @title Modo de Exibição
   * @description Como exibir as avaliações
   * @default "carousel"
   */
  modo: "carousel" | "grid" | "list"

  /**
   * @title Cor de Destaque
   * @description Cor das estrelas e destaques
   * @format color
   * @default "#ffd700"
   */
  corDestaque: string

  /**
   * @title Avaliações
   * @description Lista de avaliações
   */
  avaliacoes: Review[]
}
```

### Exemplo 3: Plugin com Configurações Avançadas

```typescript
export interface InsertionConfig {
  /**
   * @title Seletor CSS
   * @description Elemento onde o plugin será inserido
   * @default ".product-container"
   */
  seletor: string

  /**
   * @title Posição
   * @description Posição relativa ao elemento
   * @default "beforeend"
   */
  posicao: "beforebegin" | "afterbegin" | "beforeend" | "afterend"
}

export interface ColorPalette {
  /**
   * @title Cor Primária
   * @format color
   * @default "#007bff"
   */
  primaria: string

  /**
   * @title Cor Secundária
   * @format color
   * @default "#6c757d"
   */
  secundaria: string

  /**
   * @title Cor de Sucesso
   * @format color
   * @default "#28a745"
   */
  sucesso: string
}

export interface Tab {
  /**
   * @title Título
   */
  titulo: string

  /**
   * @title Ícone (Opcional)
   * @description URL do ícone
   * @format imagepicker
   */
  icone?: string

  /**
   * @title Conteúdo
   * @description Conteúdo HTML
   */
  conteudo: string
}

export interface Product {
  /**
   * @title URL do Produto
   * @description Pathname da página (/produto-x)
   * @default "/produto"
   */
  url: string

  /**
   * @title Abas
   * @description Abas específicas deste produto
   */
  abas: Tab[]
}

export interface Props {
  /**
   * @title Ativar
   * @default true
   */
  ativo: boolean

  /**
   * @title Inserção
   * @description Configuração de inserção no DOM
   */
  insercao: InsertionConfig

  /**
   * @title Cores
   * @description Paleta de cores
   */
  cores: ColorPalette

  /**
   * @title Produtos
   * @description Lista de produtos com abas
   */
  produtos: Product[]

  /**
   * @title Exibir Ícones
   * @description Mostrar ícones nas abas
   * @default true
   */
  exibirIcones: boolean

  /**
   * @title Duração da Animação
   * @description Duração em milissegundos
   * @TJS-type integer
   * @minimum 0
   * @maximum 5000
   * @default 300
   */
  duracaoAnimacao: number
}
```

---

## Boas Práticas

### 1. Nomenclatura
- Use nomes descritivos em **camelCase**
- Prefira português para propriedades visíveis ao usuário
- Use inglês apenas se for convenção do projeto

### 2. Organização
- Agrupe propriedades relacionadas em interfaces separadas
- Use interfaces aninhadas para configurações complexas
- Mantenha a interface `Props` principal simples e legível

### 3. Documentação
- Sempre inclua `@title` e `@description`
- Use `@default` sempre que possível
- Seja específico nas descrições

### 4. Validações
- Use `@minimum` e `@maximum` para números
- Use enums para valores fixos
- Marque como opcional (`?`) apenas quando realmente opcional

### 5. Valores Padrão Sensatos
- Defina valores padrão que funcionem "out of the box"
- Use valores neutros para cores
- Forneça exemplos úteis nos arrays

---

## Geração de Schema

Após definir as props em `props.ts`, execute:

```bash
appecom schema:generate
```

Ou faça o build do plugin (que gera o schema automaticamente):

```bash
appecom plugin:build nome-do-plugin
```

O arquivo `schema.json` será gerado automaticamente a partir das anotações JSDoc.

---

## Troubleshooting

### Schema não está sendo gerado corretamente

1. Verifique se todas as anotações JSDoc estão corretas
2. Certifique-se de que a interface `Props` está exportada
3. Execute `appecom schema:generate` manualmente

### Valores padrão não aparecem

1. Verifique a sintaxe do `@default`
2. Para objetos complexos, defina padrões nas propriedades individuais
3. Para arrays, considere adicionar manualmente no `schema.json`

### Formato especial não funciona

1. Verifique se o `@format` está escrito corretamente
2. Formatos suportados: `color`, `date`, `imagepicker`
3. O tipo da propriedade deve ser `string`

---

## Referência Rápida

| Anotação | Uso | Exemplo |
|----------|-----|---------|
| `@title` | Título no formulário | `@title Nome do Produto` |
| `@description` | Descrição/hint | `@description Cor de fundo do banner` |
| `@default` | Valor padrão | `@default "#ffffff"` |
| `@format color` | Color picker | `@format color` |
| `@format date` | Date picker | `@format date` |
| `@format imagepicker` | Image picker | `@format imagepicker` |
| `@minimum` | Valor mínimo | `@minimum 0` |
| `@maximum` | Valor máximo | `@maximum 100` |
| `@TJS-type integer` | Forçar inteiro | `@TJS-type integer` |

### Tipos TypeScript

| Tipo | Schema JSON | Uso |
|------|-------------|-----|
| `string` | `"type": "string"` | Textos |
| `number` | `"type": "number"` | Decimais |
| `number` + `@TJS-type integer` | `"type": "integer"` | Inteiros |
| `boolean` | `"type": "boolean"` | Sim/Não |
| `"a" \| "b"` | `"enum": ["a", "b"]` | Opções fixas |
| `Type[]` | `"type": "array"` | Listas |
| `Interface` | `"$ref": "#/definitions/..."` | Objetos aninhados |

---

## Conclusão

Este guia cobre os principais aspectos da definição de props para plugins. Para exemplos completos, consulte os plugins existentes:

- `plugins/reviews/props.ts` - Exemplo com arrays e configurações
- `plugins/product-tabs/props.ts` - Exemplo com objetos aninhados complexos
- `plugins/youtube-embed/props.ts` - Exemplo simples

Para mais informações, consulte o [README.md](README.md) principal.
