import type { Translated } from "@sharadox/sharadox-web-library/content/locale/type";

/**
 * Every word of sharadox.com's layout (owner's design, 2026-12-30): the header, its Settings, Communications and
 * Account buttons, the local navigation, On This Page and their columns, in every language. Buttons and titles are in
 * Title Case.
 */
export const LAYOUT = {
  /** The global navigation's name, and the phone menu's button. */
  main: { en: "Main", pt: "Principal" },
  menu: { en: "Open the Menu", pt: "Abrir o Menu" },
  closeMenu: { en: "Close the Menu", pt: "Fechar o Menu" },
  /** The skip link to the page's content. */
  skip: { en: "Skip to Main Content", pt: "Saltar para o Conteúdo Principal" },
  /** The global navigation's items. */
  home: { en: "Home", pt: "Início" },
  legal: { en: "Legal", pt: "Legal" },
  /** A side column's buttons and border. */
  column: {
    fold: { en: "Fold", pt: "Recolher" },
    open: { en: "Open", pt: "Abrir" },
    hide: { en: "Hide", pt: "Esconder" },
    resize: { en: "Resize", pt: "Redimensionar" },
    close: { en: "Close", pt: "Fechar" },
  },
  /** The local navigation's back button: `{name}` is the menu it goes back to. */
  back: { en: "Back to {name}", pt: "Voltar a {name}" },
  outline: { en: "On This Page", pt: "Nesta Página" },
  settings: {
    label: { en: "Settings", pt: "Definições" },
    color: { en: "Color", pt: "Cor" },
    system: { en: "System", pt: "Sistema" },
    corner: { en: "Corners", pt: "Cantos" },
    language: { en: "Language", pt: "Idioma" },
    headerHide: { en: "Hide Header on Scroll", pt: "Esconder o Cabeçalho ao Deslizar" },
    cookies: { en: "Cookie Settings", pt: "Definições de Cookies" },
  },
  communications: {
    label: { en: "Communications", pt: "Comunicações" },
    empty: { en: "Nothing new.", pt: "Nada de novo." },
    unread: { en: "{count} unread", pt: "{count} por ler" },
    markRead: { en: "Mark as Read", pt: "Marcar como Lida" },
    markUnread: { en: "Mark as Unread", pt: "Marcar como Não Lida" },
    delete: { en: "Delete", pt: "Eliminar" },
    more: { en: "More", pt: "Mais" },
    markAllRead: { en: "Mark All as Read", pt: "Marcar Todas como Lidas" },
    markAllUnread: { en: "Mark All as Unread", pt: "Marcar Todas como Não Lidas" },
    deleteAll: { en: "Delete All", pt: "Eliminar Todas" },
    confirmTitle: { en: "Delete All Communications?", pt: "Eliminar Todas as Comunicações?" },
    confirmText: {
      en: "They are deleted from this browser and can't be brought back.",
      pt: "São eliminadas deste browser e não podem ser recuperadas.",
    },
    confirm: { en: "Delete All", pt: "Eliminar Todas" },
    cancel: { en: "Cancel", pt: "Cancelar" },
  },
  /** The announcement bar over the header's row, and its X. */
  announcement: {
    label: { en: "Announcement", pt: "Anúncio" },
    close: { en: "Close the Announcement", pt: "Fechar o Anúncio" },
  },
  /** The account button, signed out, and the page it leads to while there is no account on sharadox.com yet. */
  signIn: { en: "Sign In", pt: "Iniciar Sessão" },
} as const satisfies Record<string, unknown>;

/**
 * Where this device remembers the layout's choices, the communications read or deleted and the announcements closed
 * (browser storage keys).
 */
export const LAYOUT_STORAGE_KEY = {
  localNavigation: "local-navigation",
  outline: "page-outline",
  communication: "communication",
  headerHide: "header-hide-on-scroll",
  announcement: "announcement-closed",
} as const;

/** What the layout keeps in the browser, for the cookie panel and the privacy policy. */
export const LAYOUT_STORAGE: ReadonlyArray<{ name: string; place: "local-storage"; text: Translated }> = [
  {
    name: `${LAYOUT_STORAGE_KEY.localNavigation}-…`,
    place: "local-storage",
    text: {
      en: "how wide the side menu is, and whether it is open, folded or hidden",
      pt: "a largura do menu lateral, e se está aberto, recolhido ou escondido",
    },
  },
  {
    name: `${LAYOUT_STORAGE_KEY.outline}-…`,
    place: "local-storage",
    text: {
      en: "how wide On This Page is, and whether it is open, folded or hidden",
      pt: "a largura de Nesta Página, e se está aberta, recolhida ou escondida",
    },
  },
  {
    name: LAYOUT_STORAGE_KEY.headerHide,
    place: "local-storage",
    text: {
      en: "whether the header hides as you scroll down",
      pt: "se o cabeçalho se esconde ao deslizar para baixo",
    },
  },
  {
    name: LAYOUT_STORAGE_KEY.communication,
    place: "local-storage",
    text: {
      en: "which communications you read or deleted",
      pt: "as comunicações que leu ou eliminou",
    },
  },
  {
    name: LAYOUT_STORAGE_KEY.announcement,
    place: "local-storage",
    text: { en: "which announcements you closed", pt: "os anúncios que fechou" },
  },
];
