import type { Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/** The groups the design system's local navigation files the pieces in, in its order. */
export type DesignGroup = "layout" | "control" | "floating" | "communication" | "foundation";

/**
 * The words of `/documentation/design`, sharadox.com's design system and the first section of its documentation
 * (owner's decisions, 2027-01-01; the old design.sharadox.com is on hold): its pages (the overview, the colors, the fonts, the icons, the brand, and a page for
 * every piece sharadox.com uses), its guide, their descriptions, and each piece's group and description, in every language.
 */
export const DESIGN = {
  path: "/documentation/design",
  title: { en: "Design", pt: "Design" },
  description: {
    en: "Sharadox's design system: every piece sharadox.com is built from, with live examples, and its icons, brand, colors and fonts.",
    pt: "O sistema de design da Sharadox: cada peça de que o sharadox.com é feito, com exemplos ao vivo, e os seus ícones, marca, cores e tipos de letra.",
  },
  overview: { en: "Overview", pt: "Visão Geral" },
  foundations: { en: "Foundations", pt: "Fundamentos" },
  intro: {
    en: "Everything here is live: the same pieces the site runs, from @sharadox/sharadox-design-web-library. Each piece's page shows it working, its code, the pieces it is built from and where it is used.",
    pt: "Tudo aqui está ao vivo: as mesmas peças que o site usa, de @sharadox/sharadox-design-web-library. A página de cada peça mostra-a a funcionar, o seu código, as peças de que é feita e onde é usada.",
  },
  foundation: {
    color: {
      path: "/documentation/design/color",
      title: { en: "Colors", pt: "Cores" },
      description: {
        en: "The palette of each color style, as the pieces read it: the page's colors, the brand's and the role colors.",
        pt: "A paleta de cada estilo de cor, como as peças a leem: as cores da página, a da marca e as cores de função.",
      },
      swatch: { en: "Palette", pt: "Paleta" },
    },
    font: {
      path: "/documentation/design/font",
      title: { en: "Fonts", pt: "Tipos de Letra" },
      description: {
        en: "The four Geist fonts as tokens: Sans for everything, Mono for code, Serif and Pixel ready for a brand that wants them.",
        pt: "Os quatro tipos de letra Geist como tokens: Sans para tudo, Mono para código, Serif e Pixel prontos para uma marca que os queira.",
      },
      sample: {
        en: "Sphinx of black quartz, judge my vow. 0123456789",
        pt: "Sphinx of black quartz, judge my vow. 0123456789",
      },
    },
    icon: {
      path: "/documentation/design/icon",
      title: { en: "Icons", pt: "Ícones" },
      description: {
        en: "Every icon of @sharadox/icon-web-library, drawn in the corner style you chose, with its name.",
        pt: "Cada ícone de @sharadox/icon-web-library, desenhado no estilo de cantos que escolheu, com o seu nome.",
      },
    },
    brand: {
      path: "/documentation/design/brand",
      title: { en: "Brand", pt: "Marca" },
      description: {
        en: "Sharadox's logotype, its icon and its products' lockups, in the brand color and the corner style you chose.",
        pt: "O logótipo da Sharadox, o seu ícone e os logótipos dos seus produtos, na cor da marca e no estilo de cantos que escolheu.",
      },
      logotype: { en: "Logotype", pt: "Logótipo" },
      icon: { en: "Icon", pt: "Ícone" },
      product: { en: "Products", pt: "Produtos" },
    },
  },
  guide: {
    path: "/documentation/design/guide",
    title: { en: "Guide", pt: "Guia" },
    description: {
      en: "How the design system works: setting it up, its one source of truth, and what every piece is for, in its own words.",
      pt: "Como funciona o sistema de design: a configuração, a sua fonte única de verdade, e para que serve cada peça, nas suas próprias palavras (em inglês).",
    },
  },
  component: {
    path: "/documentation/design/component",
    title: { en: "Components", pt: "Componentes" },
  },
  /** The words of a piece's page. */
  piece: {
    example: { en: "Example", pt: "Exemplo" },
    code: { en: "Code", pt: "Código" },
    parts: { en: "Built From", pt: "Feito De" },
    partsNone: { en: "Nothing else: it is a base piece.", pt: "Nada mais: é uma peça de base." },
    usedIn: { en: "Used In", pt: "Usado Em" },
    usedInNone: {
      en: "Used by sharadox.com itself, no other piece.",
      pt: "Usado pelo próprio sharadox.com, por nenhuma outra peça.",
    },
    import: { en: "Import", pt: "Importar" },
    copy: { en: "Copy", pt: "Copiar" },
    copied: { en: "Copied.", pt: "Copiado." },
  },
  /** The words of the live examples. */
  example: {
    save: { en: "Save", pt: "Guardar" },
    share: { en: "Share", pt: "Partilhar" },
    done: { en: "Done", pt: "Concluído" },
    open: { en: "Open", pt: "Abrir" },
    close: { en: "Close", pt: "Fechar" },
    edit: { en: "Edit", pt: "Editar" },
    delete: { en: "Delete", pt: "Eliminar" },
    actions: { en: "Actions", pt: "Ações" },
    size: { en: "Size", pt: "Tamanho" },
    small: { en: "Small", pt: "Pequeno" },
    medium: { en: "Medium", pt: "Médio" },
    large: { en: "Large", pt: "Grande" },
    month: { en: "Month", pt: "Mês" },
    email: { en: "Email", pt: "Email" },
    emailHint: { en: "We never share it.", pt: "Nunca o partilhamos." },
    notify: { en: "Notify Me", pt: "Notificar-me" },
    dialogTitle: { en: "A Dialog", pt: "Um Diálogo" },
    dialogText: {
      en: "It opens in the middle of the screen and leaves the way it came.",
      pt: "Abre no meio do ecrã e sai como entrou.",
    },
    panelText: {
      en: "The header's surface spreads behind this, over the whole screen.",
      pt: "A superfície do cabeçalho espalha-se atrás disto, sobre todo o ecrã.",
    },
    announcement: {
      en: "An announcement for every visitor. Close it with the X.",
      pt: "Um anúncio para cada visitante. Feche-o com o X.",
    },
    long: {
      en: "Words that don't fit on one line are cut with an ellipsis and shown whole in a tip.",
      pt: "Palavras que não cabem numa linha são cortadas com reticências e mostradas inteiras numa dica.",
    },
    remembered: {
      en: "Pressed {count} times, remembered on this device.",
      pt: "Carregado {count} vezes, lembrado neste dispositivo.",
    },
    press: { en: "Press", pt: "Carregar" },
    show: { en: "Show", pt: "Mostrar" },
    hide: { en: "Hide", pt: "Esconder" },
    lock: { en: "Hold the Page Still for 3 Seconds", pt: "Segurar a Página 3 Segundos" },
    hidden: { en: "Heard by screen readers, not seen: ", pt: "Ouvido pelos leitores de ecrã, não visto: " },
    page: {
      en: "This very page is built with it: look around it (the header, the columns, the footer).",
      pt: "Esta mesma página é feita com ela: olhe à sua volta (o cabeçalho, as colunas, o rodapé).",
    },
    computed: { en: "Worked out live in your browser:", pt: "Calculado ao vivo no seu browser:" },
  },
  group: {
    layout: { en: "Layout", pt: "Layout" },
    control: { en: "Controls", pt: "Controlos" },
    floating: { en: "Floating", pt: "Flutuantes" },
    communication: { en: "Communication", pt: "Comunicação" },
    foundation: { en: "Foundation", pt: "Base" },
  } satisfies Record<DesignGroup, Translated>,
} as const;

/** Each piece's group and what it is, in a sentence. A test requires one for every piece `/documentation/design` shows. */
export const DESIGN_PIECE: Record<string, { group: DesignGroup; description: Translated }> = {
  "announcement-bar": {
    group: "layout",
    description: {
      en: "Notices for every visitor over the header's row, one at a time, closing remembered on the device.",
      pt: "Avisos para cada visitante por cima da linha do cabeçalho, um de cada vez, o fecho lembrado no dispositivo.",
    },
  },
  "application-body": {
    group: "layout",
    description: {
      en: "The content between its side columns, wrapped like the header, its outer lines only away from the screen's edges.",
      pt: "O conteúdo entre as suas colunas laterais, com a largura do cabeçalho, as linhas exteriores só longe das margens do ecrã.",
    },
  },
  "application-header": {
    group: "layout",
    description: {
      en: "The sticky header: logo, navigation and buttons, a menu over the whole screen on a phone, hiding on scroll if asked.",
      pt: "O cabeçalho fixo: logótipo, navegação e botões, um menu sobre todo o ecrã no telemóvel, a esconder-se ao deslizar se pedido.",
    },
  },
  "application-layout": {
    group: "layout",
    description: {
      en: "The page's frame: the header, the page and the footer, at least the screen's height.",
      pt: "A moldura da página: o cabeçalho, a página e o rodapé, com pelo menos a altura do ecrã.",
    },
  },
  "bar-surface": {
    group: "foundation",
    description: {
      en: "The floating surface of bars and panels: the page's color, mostly opaque, what is behind blurred.",
      pt: "A superfície flutuante de barras e painéis: a cor da página, quase opaca, o que está atrás desfocado.",
    },
  },
  box: {
    group: "foundation",
    description: {
      en: "The base of every piece: a flex box with a variant, color, corners, size, sections, states and glow.",
      pt: "A base de cada peça: uma caixa flex com variante, cor, cantos, tamanho, secções, estados e brilho.",
    },
  },
  "box-axis": {
    group: "foundation",
    description: {
      en: "How a box's tint and placed parts are written as custom properties, following the reading direction.",
      pt: "Como a tonalidade e as partes posicionadas de uma caixa se escrevem em propriedades, seguindo a direção de leitura.",
    },
  },
  "browser-communication": {
    group: "communication",
    description: {
      en: "Which communications were read or deleted, kept in this browser for visitors without an account.",
      pt: "As comunicações lidas ou eliminadas, guardadas neste browser para visitantes sem conta.",
    },
  },
  button: {
    group: "control",
    description: {
      en: "A button, or a link that looks the same; with actions, its own buttons in its suffix.",
      pt: "Um botão, ou uma ligação com o mesmo aspeto; com ações, os seus próprios botões no sufixo.",
    },
  },
  "button-default": {
    group: "control",
    description: {
      en: "Defaults for every button inside it; what a button is given still wins.",
      pt: "Predefinições para cada botão dentro dele; o que um botão recebe continua a ganhar.",
    },
  },
  choice: {
    group: "control",
    description: {
      en: "One option out of several, as a group of buttons framed like a switch.",
      pt: "Uma opção entre várias, como um grupo de botões enquadrados como um interruptor.",
    },
  },
  code: {
    group: "foundation",
    description: {
      en: "Code in a box, its words colored by kind, with a button that copies it.",
      pt: "Código numa caixa, as palavras coloridas por tipo, com um botão que o copia.",
    },
  },
  "code-highlight": {
    group: "foundation",
    description: {
      en: "Splits code into its kinds of words (keywords, strings, comments) to color them.",
      pt: "Divide o código nos seus tipos de palavras (palavras-chave, textos, comentários) para as colorir.",
    },
  },
  "copy-button": {
    group: "control",
    description: {
      en: "A button that copies a value, its icon turning into a check for a moment.",
      pt: "Um botão que copia um valor, o ícone a passar a um visto por um momento.",
    },
  },
  "cross-fade": {
    group: "foundation",
    description: {
      en: "One thing fading into another in the same place.",
      pt: "Uma coisa a desvanecer para outra no mesmo lugar.",
    },
  },
  "communication-menu": {
    group: "communication",
    description: {
      en: "The header's communications: a bell with the unread count opening each one as a button with its actions.",
      pt: "As comunicações do cabeçalho: um sino com o número por ler que abre cada uma como um botão com as suas ações.",
    },
  },
  "control-aria": {
    group: "foundation",
    description: {
      en: "Moves a field's accessible names and descriptions onto its real control, merging them.",
      pt: "Passa os nomes e descrições acessíveis de um campo para o seu controlo real, juntando-os.",
    },
  },
  dialog: {
    group: "floating",
    description: {
      en: "A modal dialog in the middle of the screen, leaving with its opening reversed.",
      pt: "Um diálogo modal no meio do ecrã, a sair com a abertura invertida.",
    },
  },
  field: {
    group: "control",
    description: {
      en: "A form field's frame: its label, its control, its hint and its live error.",
      pt: "A moldura de um campo de formulário: o rótulo, o controlo, a dica e o erro ao vivo.",
    },
  },
  "floating-frame": {
    group: "floating",
    description: {
      en: "A dropdown's frame: the box and its pointer as one element, 16 from its button, growing out of the pointer.",
      pt: "A moldura de um menu suspenso: a caixa e o seu ponteiro como um só elemento, a 16 do botão, a crescer do ponteiro.",
    },
  },
  "floating-pointer": {
    group: "floating",
    description: {
      en: "The triangle aiming a dropdown at its button, in the box's line color and corner style.",
      pt: "O triângulo que aponta um menu suspenso para o seu botão, na cor da linha e no estilo de cantos da caixa.",
    },
  },
  "floating-pointer-place": {
    group: "floating",
    description: {
      en: "Where a pointer goes: the button's center, seen from the box's corner.",
      pt: "Onde fica um ponteiro: o centro do botão, visto do canto da caixa.",
    },
  },
  "floating-variant": {
    group: "floating",
    description: {
      en: "The look of floating panels: the variant and background that follow their button's.",
      pt: "O aspeto dos painéis flutuantes: a variante e o fundo que seguem os do seu botão.",
    },
  },
  "focus-source": {
    group: "foundation",
    description: {
      en: "Whether the focus came from the keyboard, so the ring shows only then.",
      pt: "Se o foco veio do teclado, para o anel aparecer só nesse caso.",
    },
  },
  focusable: {
    group: "foundation",
    description: {
      en: "The elements inside a box that the keyboard can reach, in order.",
      pt: "Os elementos dentro de uma caixa a que o teclado chega, por ordem.",
    },
  },
  "form-context": {
    group: "foundation",
    description: {
      en: "Lets fields tell their form whether they are broken, so it can point to the first one.",
      pt: "Deixa os campos dizerem ao formulário se têm erros, para ele apontar o primeiro.",
    },
  },
  "global-navigation": {
    group: "layout",
    description: {
      en: "The header's pages as buttons, groups as dropdowns; on a phone, rows with submenus.",
      pt: "As páginas do cabeçalho como botões, os grupos como menus suspensos; no telemóvel, linhas com submenus.",
    },
  },
  "glow-layer": {
    group: "foundation",
    description: {
      en: "The soft light a box can give around or inside it, following the pointer if asked.",
      pt: "A luz suave que uma caixa pode dar à volta ou por dentro, a seguir o ponteiro se pedido.",
    },
  },
  "gradient-line": {
    group: "foundation",
    description: {
      en: "A line drawn with the interface's gradient, for borders and separators.",
      pt: "Uma linha desenhada com o gradiente da interface, para contornos e separadores.",
    },
  },
  "icon-choice": {
    group: "control",
    description: {
      en: "A choice of icons in a framed group, each named in the browser's tip.",
      pt: "Uma escolha de ícones num grupo enquadrado, cada um nomeado na dica do browser.",
    },
  },
  indicator: {
    group: "communication",
    description: {
      en: "A count or dot over a piece's corner, popping in and out.",
      pt: "Um número ou ponto sobre o canto de uma peça, a aparecer e desaparecer.",
    },
  },
  "interface-configuration": {
    group: "foundation",
    description: {
      en: "The single source of truth: colors, styles, sizes, fonts and breakpoints every piece reads.",
      pt: "A fonte única: cores, estilos, tamanhos, tipos de letra e pontos de quebra que cada peça lê.",
    },
  },
  "interface-gradient": {
    group: "foundation",
    description: {
      en: "One gradient of the interface, written as CSS.",
      pt: "Um gradiente da interface, escrito em CSS.",
    },
  },
  "interface-gradients": {
    group: "foundation",
    description: {
      en: "Every gradient of the interface, for each color style.",
      pt: "Todos os gradientes da interface, para cada estilo de cor.",
    },
  },
  "interface-style": {
    group: "foundation",
    description: {
      en: "Puts the interface's style sheet in the page's head, once.",
      pt: "Põe a folha de estilos da interface na cabeça da página, uma vez.",
    },
  },
  "interface-words": {
    group: "foundation",
    description: {
      en: "The words the pieces say themselves, like a field's errors, in every language.",
      pt: "As palavras que as peças dizem sozinhas, como os erros de um campo, em cada idioma.",
    },
  },
  listbox: {
    group: "floating",
    description: {
      en: "The list of options a select opens, in the top layer, moved through with the keyboard.",
      pt: "A lista de opções que um seletor abre, na camada superior, percorrida com o teclado.",
    },
  },
  "local-navigation": {
    group: "layout",
    description: {
      en: "An area's pages in a side column, submenus sliding in with a way back.",
      pt: "As páginas de uma área numa coluna lateral, os submenus a deslizar com um caminho de volta.",
    },
  },
  menu: {
    group: "floating",
    description: {
      en: "A dropdown of actions and links, moved through with the keyboard, with submenus.",
      pt: "Um menu suspenso de ações e ligações, percorrido com o teclado, com submenus.",
    },
  },
  modal: {
    group: "floating",
    description: {
      en: "What dialogs are built on: the browser's modal dialog, its panel, header and backdrop.",
      pt: "Aquilo de que os diálogos são feitos: o diálogo modal do browser, o painel, o cabeçalho e o fundo.",
    },
  },
  "page-outline": {
    group: "layout",
    description: {
      en: "On This Page: the page's headings in a side column, the one being read marked.",
      pt: "Nesta Página: os títulos da página numa coluna lateral, o que está a ser lido marcado.",
    },
  },
  popover: {
    group: "floating",
    description: {
      en: "The generic dropdown: any content in a box 16 from its button, padded 8, its items 8 apart.",
      pt: "O menu suspenso genérico: qualquer conteúdo numa caixa a 16 do botão, com 8 de margem, os itens a 8.",
    },
  },
  presence: {
    group: "foundation",
    description: {
      en: "Keeps a piece while it leaves, so it can fade out the way it came in.",
      pt: "Mantém uma peça enquanto sai, para ela desaparecer como apareceu.",
    },
  },
  "relative-time": {
    group: "communication",
    description: {
      en: "How long ago a time was, in the locale's words.",
      pt: "Há quanto tempo foi um momento, nas palavras do idioma.",
    },
  },
  "remembered-value": {
    group: "foundation",
    description: {
      en: "A value kept on the device, the same in every tab and every use on the page.",
      pt: "Um valor guardado no dispositivo, o mesmo em cada separador e em cada uso na página.",
    },
  },
  responsive: {
    group: "foundation",
    description: {
      en: "A value that changes with the screen's width, as the interface's breakpoints name it.",
      pt: "Um valor que muda com a largura do ecrã, como os pontos de quebra da interface o nomeiam.",
    },
  },
  "responsive-property": {
    group: "foundation",
    description: {
      en: "Writes a responsive value as custom properties for each breakpoint.",
      pt: "Escreve um valor responsivo em propriedades para cada ponto de quebra.",
    },
  },
  "screen-panel": {
    group: "layout",
    description: {
      en: "What opens over a phone's whole screen under the header, on the header's own spread surface.",
      pt: "O que abre sobre todo o ecrã do telemóvel debaixo do cabeçalho, na própria superfície do cabeçalho.",
    },
  },
  "scroll-lock": {
    group: "foundation",
    description: {
      en: "Holds the page still behind something open, keeping its scrollbar's room.",
      pt: "Segura a página atrás de algo aberto, mantendo o espaço da barra de deslocamento.",
    },
  },
  "scrolling-box": {
    group: "foundation",
    description: {
      en: "Keeps a scrollbar inside its box's rounded corners.",
      pt: "Mantém a barra de deslocamento dentro dos cantos arredondados da caixa.",
    },
  },
  select: {
    group: "control",
    description: {
      en: "The interface's own select: a field opening a list of options.",
      pt: "O seletor da própria interface: um campo que abre uma lista de opções.",
    },
  },
  separator: {
    group: "foundation",
    description: {
      en: "A line between things, across or along.",
      pt: "Uma linha entre coisas, na horizontal ou na vertical.",
    },
  },
  "side-column": {
    group: "layout",
    description: {
      en: "A sticky column for anything: open, folded or hidden, resizable, full screen on a phone.",
      pt: "Uma coluna fixa para qualquer coisa: aberta, recolhida ou escondida, redimensionável, em ecrã inteiro no telemóvel.",
    },
  },
  "skip-link": {
    group: "layout",
    description: {
      en: "Goes straight to the content, shown only when the keyboard reaches it.",
      pt: "Vai direto ao conteúdo, visível só quando o teclado lá chega.",
    },
  },
  spinner: {
    group: "foundation",
    description: {
      en: "The loader shown on what is awaited.",
      pt: "O indicador de carregamento mostrado no que se espera.",
    },
  },
  "style-sheet": {
    group: "foundation",
    description: {
      en: "Writes the interface's configuration as one CSS style sheet.",
      pt: "Escreve a configuração da interface numa folha de estilos CSS.",
    },
  },
  "submenu-navigation": {
    group: "layout",
    description: {
      en: "The rows of a navigation with submenus, sliding in reading direction, with an arrow back.",
      pt: "As linhas de uma navegação com submenus, a deslizar na direção de leitura, com uma seta de volta.",
    },
  },
  switch: {
    group: "control",
    description: {
      en: "An on and off switch with its label.",
      pt: "Um interruptor de ligar e desligar com o seu rótulo.",
    },
  },
  text: {
    group: "foundation",
    description: {
      en: "Running text in the interface's sizes and colors.",
      pt: "Texto corrido nos tamanhos e cores da interface.",
    },
  },
  "top-layer": {
    group: "floating",
    description: {
      en: "Places a floating panel in the browser's top layer beside its anchor, on whole pixels.",
      pt: "Coloca um painel flutuante na camada superior do browser ao lado da âncora, em píxeis inteiros.",
    },
  },
  "top-layer-position": {
    group: "floating",
    description: {
      en: "Where a floating panel goes around its anchor, flipping where there is no room.",
      pt: "Onde fica um painel flutuante à volta da âncora, a virar onde não há espaço.",
    },
  },
  "truncated-text": {
    group: "foundation",
    description: {
      en: "Words on one line cut with an ellipsis, shown whole in a tip while cut.",
      pt: "Palavras numa linha cortadas com reticências, inteiras numa dica enquanto cortadas.",
    },
  },
  "validity-message": {
    group: "foundation",
    description: {
      en: "A field's error in plain words, from the browser's validity.",
      pt: "O erro de um campo em palavras simples, a partir da validade do browser.",
    },
  },
  "visually-hidden": {
    group: "foundation",
    description: {
      en: "Words heard by screen readers but not seen.",
      pt: "Palavras ouvidas pelos leitores de ecrã mas não vistas.",
    },
  },
  "whole-pixel": {
    group: "foundation",
    description: {
      en: "Rounds places and sizes to whole pixels, so 1px lines stay crisp.",
      pt: "Arredonda posições e tamanhos a píxeis inteiros, para as linhas de 1px ficarem nítidas.",
    },
  },
  "whole-pixel-place": {
    group: "foundation",
    description: {
      en: "Grows a centered box onto whole pixels, so its line is as crisp on every side.",
      pt: "Aumenta uma caixa centrada para píxeis inteiros, para a linha ser igualmente nítida em cada lado.",
    },
  },
};

/**
 * A piece's name, from its folder: `screen-panel` → "Screen Panel".
 *
 * @example
 * designPieceName("floating-pointer-place"); // "Floating Pointer Place"
 */
export function designPieceName(piece: string): string {
  return piece
    .split("-")
    .map((word) => word[0]!.toUpperCase() + word.slice(1))
    .join(" ");
}
