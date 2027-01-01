/**
 * Every design system piece sharadox.com uses (`DESIGN_ROOTS` and every piece they are built from), each with the
 * pieces it is built from and its usage examples, read from the installed `@sharadox/sharadox-design-web-library`.
 * Written by `pnpm design-source:build`; never edited by hand.
 *
 * @example
 * DESIGN_SOURCE.button.parts; // ["box", "button-default", "form-context"]
 */
export const DESIGN_SOURCE: Record<string, { parts: readonly string[]; examples: readonly string[] }> = {
  "announcement-bar": {
    parts: ["box", "button", "remembered-value", "presence"],
    examples: [
      '<ApplicationHeader announcement={<AnnouncementBar announcements={[{ id: "maintenance-2027-01-04", text: "…" }]}\n  label="Announcement" closeLabel="Close the Announcement" />} … />',
    ],
  },
  "application-body": {
    parts: [],
    examples: [
      '// src/app/[locale]/portfolio/layout.tsx\n<ApplicationBody as="div" start={<LocalNavigation … />}>{children}</ApplicationBody>\n// a page\n<ApplicationBody end={<PageOutline label="On This Page" words={words} />}>…</ApplicationBody>',
    ],
  },
  "application-header": {
    parts: ["button", "screen-panel", "presence", "bar-surface"],
    examples: [
      '<ApplicationHeader start={<Logo />} navigation={<GlobalNavigation … />} end={<SettingsMenu … />}\n  menu={<GlobalNavigation orientation="vertical" … />} menuLabel="Open the Menu" closeLabel="Close the Menu" />',
    ],
  },
  "application-layout": {
    parts: [],
    examples: [
      "<ApplicationLayout header={<ApplicationHeader … />} footer={<SiteFooter … />}>\n  <ApplicationBody>…</ApplicationBody>\n</ApplicationLayout>",
    ],
  },
  "bar-surface": {
    parts: [],
    examples: [
      '<Box as="nav" variant="transparent" {...BAR_SURFACE} {...base} className={styles.sticky} />\n// index.module.scss: @use "bar-surface"; .sticky { @include bar-surface.glass; }',
    ],
  },
  box: {
    parts: ["focus-source", "responsive", "spinner", "glow-layer", "indicator", "gradient-line"],
    examples: [
      '<Box variant="filled" color="index" {...defined(base)} />',
      "<Listbox {...partProperties(properties, properties.listbox)} />",
      'isFilled({ base: "outlined", 960: "filled" }); // true',
      '<Button variant="transparent" {...insidePartProperties(base, closeButton)} />',
      "fieldParts(insideLook(base), parts);",
      '<Box {...ownProperties(base, { role: "tab", onClick: choose })} />',
      '<Box variant="outlined" color="brand" padding={16} direction={{ base: "top-to-bottom", 960: "left-to-right" }}>…</Box>\n<Box as="button" aria-label="Inbox, 3 unread" indicator={{ count: 3 }}>Inbox</Box>\n<Box variant="outlined" backgroundColor="background" opaqueTransparency>A panel over the page</Box>',
    ],
  },
  "box-axis": {
    parts: ["interface-configuration"],
    examples: [
      'tintOf("transparent"); // [color-mix(… var(--backing-transparent-color)), var(--backing-transparent-color-gradient, none), blur(…)]',
      'placeAcross("indicator", { inline: 1 }); // { "indicator-x": "calc(var(--indicator-inline-origin) + var(--indicator-inline-direction) * 1)" }',
      'indicatorAxes(DEFAULT_INTERFACE.positions).map((axis) => axis.attribute); // ["data-indicator-horizontal", "data-indicator-vertical"]',
      'boxAxes(DEFAULT_INTERFACE.scale).map((axis) => axis.attribute); // ["data-variant", "data-background", "data-outline", "data-direction", …]',
    ],
  },
  "browser-communication": {
    parts: ["remembered-value"],
    examples: [
      'const kept = useBrowserCommunications("communication", SYSTEM_COMMUNICATIONS);\n<CommunicationMenu communications={kept.communications} onReadChange={kept.setRead} onDelete={kept.remove}\n  onReadAll={kept.readAll} onUnreadAll={kept.unreadAll} onDeleteAll={kept.removeAll} words={words} />',
    ],
  },
  button: {
    parts: ["box", "button-default", "form-context"],
    examples: [
      '<Button type="submit" loading={saving}>Save</Button>\n<Button href="/en/contact" variant="outlined">Contact</Button>\n<Button square icon="close" variant="transparent" aria-label="Close" />\n<Button variant="transparent" href="/en/sign-in" actions={<Button square icon="trash" aria-label="Delete" onClick={remove} />}>New Sign-In</Button>',
    ],
  },
  "button-default": {
    parts: [],
    examples: ['<ButtonDefault.Provider value={{ variant: "transparent" }}>{actions}</ButtonDefault.Provider>'],
  },
  choice: {
    parts: ["box", "button"],
    examples: [
      '<Choice label="Size" options={[{ value: "small", label: "Small" }, …]} value={size} onChange={setSize} />',
    ],
  },
  code: {
    parts: ["box", "code-highlight", "copy-button", "floating-variant", "text", "scrolling-box"],
    examples: [
      '<Code language="tsx" title="page.tsx" copyable copyLabel="Copy" copiedLabel="Copied." lineNumbers>{source}</Code>\n<Text>Run <Code inline language="sh">pnpm verify</Code> first.</Text>',
    ],
  },
  "code-highlight": {
    parts: [],
    examples: [
      'CODE_LANGUAGES.includes("typescript"); // true',
      'parseHighlight(\'<span class="hljs-keyword">const</span> x\'); // [{ token: "keyword", children: ["const"] }, " x"]',
      'splitLines(["a\\nb"]); // [["a"], ["b"]]',
      'highlightCode("const x = 1;", { language: "ts" }).lines; // [[{ token: "keyword", children: ["const"] }, " x = ", …]]',
    ],
  },
  "communication-menu": {
    parts: ["button", "dialog", "menu", "relative-time", "popover"],
    examples: [
      'const kept = useBrowserCommunications("communication", SYSTEM_COMMUNICATIONS);\n<CommunicationMenu communications={kept.communications} words={words} onReadChange={kept.setRead} … />',
    ],
  },
  "control-aria": {
    parts: [],
    examples: [
      "const { aria, rest } = splitAria(properties);\n<Box {...rest}><input {...controlAria(aria, control)} /></Box>",
      '<input {...controlAria({ "aria-describedby": "note" }, { "aria-describedby": "email-hint" })} /> // "note email-hint"',
    ],
  },
  "copy-button": {
    parts: ["box", "button", "cross-fade", "visually-hidden"],
    examples: ['<CopyButton value={secret} label="Copy" copiedLabel="Copied." />'],
  },
  "cross-fade": {
    parts: [],
    examples: [
      '<CrossFade shown={copied ? "copied" : "copy"} items={{ copy: <><Icon name="copy" />Copy</>, copied: <Icon name="check" /> }} />',
    ],
  },
  dialog: {
    parts: ["modal", "scrolling-box"],
    examples: [
      '<Dialog open={asking} onClose={() => setAsking(false)} title="Check Your Email" closeLabel="Close">…</Dialog>',
    ],
  },
  field: {
    parts: ["box", "form-context", "interface-words", "validity-message", "visually-hidden"],
    examples: [
      "<Field label={label} {...fieldParts(base, { labelBox, hintBox, errorBox })}>…</Field>",
      'fieldErrors("abc", [{ test: (value) => value.length >= 8, message: "At least 8 characters." }]); // ["At least 8 characters."]',
      'const check = useFieldCheck({ error, rules, value });\n<Field label="Visit" check={check}>…</Field>',
      '<Field label="Email" hint="We never share it." error={error}>{(control) => <input {...control} type="email" />}</Field>\n<Field label="Code" validityMessages={{ tooShort: "Use pelo menos {minimum} caracteres." }}>{(control) => <input {...control} minLength={6} />}</Field>\n<Field label="Password" value={password} rules={[{ test: (value) => value.length >= 8, message: "At least 8 characters." }]}>\n  {(control) => <input {...control} value={password} onChange={(event) => setPassword(event.target.value)} />}\n</Field>',
    ],
  },
  "floating-frame": {
    parts: ["floating-pointer", "top-layer"],
    examples: [
      "const { present, leaving, onAnimationEnd } = usePresence(open);\nreturn <span className={styles.anchor}>{button}{present && <FloatingFrame leaving={leaving} onAnimationEnd={onAnimationEnd}><Box …>…</Box></FloatingFrame>}</span>;",
    ],
  },
  "floating-pointer": {
    parts: [],
    examples: ["<FloatingFrame>{panel}</FloatingFrame> // draws <FloatingPointer /> before the panel"],
  },
  "floating-pointer-place": {
    parts: [],
    examples: [
      'floatingPointerPlace(button.getBoundingClientRect(), { left: 16, top: 64, right: 316, bottom: 300 });\n// { side: "top", x: 100, y: -32 }',
    ],
  },
  "floating-variant": {
    parts: [],
    examples: [
      "<Box variant={variant} {...base} backgroundColor={floatingBackgroundColor({ variant, color, backgroundColor })} … />",
      "<Listbox variant={floatingVariant(field)} … /> // an inline select opens an outlined list",
    ],
  },
  "focus-source": { parts: [], examples: ['element.toggleAttribute("data-pointer-focus", focusedByPointer());'] },
  focusable: { parts: [], examples: ["const [first] = focusableElements(panel);\nfirst?.focus();"] },
  "form-context": {
    parts: [],
    examples: [
      "const form = useContext(FormContext);\nuseEffect(() => form?.register({ id, broken, reveal }), [form, id, broken, reveal]);",
    ],
  },
  "global-navigation": {
    parts: ["button", "popover", "truncated-text", "submenu-navigation"],
    examples: [
      'isCurrentPath({ label: "Portfolio", href: "/en/portfolio" }, "/en/portfolio/a"); // true',
      '<GlobalNavigation label="Main" items={[{ label: "Home", href: "/en", exact: true }, { label: "Legal", items: [...] }]} />\n<GlobalNavigation label="Main" items={items} orientation="vertical" backLabel="Voltar a {name}" />',
    ],
  },
  "glow-layer": {
    parts: [],
    examples: ['<GlowLayer attributes={{ "data-color": "brand", "data-glow-horizontal": "end" }} boundary="inside" />'],
  },
  "gradient-line": { parts: [], examples: ['@use "gradient-line";'] },
  "icon-choice": {
    parts: ["choice"],
    examples: [
      '<IconChoice label="Color" value={color} onChange={setColor} options={[{ value: "inherit", label: "System", icon: "monitor" }, { value: "black", label: "Black", icon: "moon" }, { value: "white", label: "White", icon: "sun" }]} />',
    ],
  },
  indicator: {
    parts: ["box", "presence", "responsive", "visually-hidden"],
    examples: [
      'indicatorText(120); // "99+"\nindicatorText(12, 9); // "9+"',
      '<Button square icon="mail" aria-label="Inbox, 3 unread" indicator={{ count: 3 }} />\n<Avatar name="Ana" indicator={{ color: "success", label: "Online", vertical: "start" }} />\n<Button icon="mail" indicator={{ count: 0, showZero: true }}>Inbox</Button>',
    ],
  },
  "interface-configuration": {
    parts: [],
    examples: [
      'export const INTERFACE = defineInterface({\n  colors: { gold: { rgb: { white: "180 140 60", black: "212 175 90" } }, brand: { of: "gold" } },\n  defaultCornerStyle: "circle",\n  defaultScrollbar: { variant: "filled" },\n});',
    ],
  },
  "interface-gradient": {
    parts: [],
    examples: [
      'interfaceGradientId("rainbow"); // "interface-gradient-rainbow"',
      'gradientLine("90deg"); // { x1: 0, y1: 0.5, x2: 1, y2: 0.5 }',
      'interfaceGradients(defineInterface()); // [{ id: "interface-gradient-rainbow", line: { x1: 0, … }, stops: [ "rgb(var(--red-color-rgb) / …)", … ] }]',
    ],
  },
  "interface-gradients": {
    parts: ["interface-gradient"],
    examples: ["<InterfaceGradients configuration={INTERFACE} />"],
  },
  "interface-style": {
    parts: ["interface-gradients", "style-sheet"],
    examples: ["<head><StyleScript configuration={STYLES} /><InterfaceStyle configuration={INTERFACE} /></head>"],
  },
  "interface-words": {
    parts: ["validity-message"],
    examples: [
      'DEFAULT_INTERFACE_WORDS.validity.valueMissing; // "Fill in this field."',
      'export const WORDS = defineInterfaceWords({ validity: { valueMissing: "Preencha este campo.", tooShort: "Use pelo menos {minimum} caracteres." } });',
      '<InterfaceWords.Provider value={locale === "pt" ? PORTUGUESE_WORDS : DEFAULT_INTERFACE_WORDS}>{children}</InterfaceWords.Provider>',
    ],
  },
  listbox: {
    parts: ["box", "floating-variant", "presence", "top-layer", "scrolling-box"],
    examples: [
      '<Listbox open={open} id={listId} labelledBy={labelId} options={options} chosen={value} active={active} onActive={setActive} onChoose={choose} option={{ corner: "square" }} />',
    ],
  },
  "local-navigation": {
    parts: ["side-column", "submenu-navigation"],
    examples: [
      '<LocalNavigation label="Portfolio" items={[{ label: "All Projects", href: "/en/portfolio" }, { label: "Luis Pires Decor", items: [...] }]} words={words} />',
    ],
  },
  menu: {
    parts: [
      "box",
      "button",
      "floating-variant",
      "presence",
      "separator",
      "top-layer",
      "floating-frame",
      "scrolling-box",
    ],
    examples: [
      '<Menu items={[{ label: "Edit", icon: "pencil", onSelect: edit }, { type: "separator" }, { label: "Delete", destructive: true, onSelect: remove }]}>Actions</Menu>',
    ],
  },
  modal: {
    parts: ["box", "button", "floating-variant", "whole-pixel-place", "scroll-lock"],
    examples: [
      '<Modal open={open} onClose={close} title="Filters" closeLabel="Close" classes={styles} attributes={{ "data-edge": "end" }}>…</Modal>',
    ],
  },
  "page-outline": {
    parts: ["button", "side-column", "truncated-text"],
    examples: [
      'headingId("Água Ação", new Set()); // "agua-acao"',
      '<PageOutline label="On This Page" words={words} />',
    ],
  },
  popover: {
    parts: ["box", "button-default", "floating-frame", "floating-variant", "focusable", "presence", "scrolling-box"],
    examples: [
      '<Popover trigger={(attributes) => <Button {...attributes}>Share</Button>}>\n  {({ close }) => <><CopyButton value={address} label="Copy" copiedLabel="Copied" /><Button onClick={close}>Done</Button></>}\n</Popover>',
    ],
  },
  presence: {
    parts: [],
    examples: [
      "const { present, leaving, onAnimationEnd } = usePresence(open);\nreturn present && <div data-leaving={leaving || undefined} onAnimationEnd={onAnimationEnd}>…</div>;",
    ],
  },
  "relative-time": { parts: [], examples: ['relativeTime(communication.time, Date.now(), "en"); // "5 minutes ago"'] },
  "remembered-value": {
    parts: [],
    examples: [
      'const width = useRememberedValue("local-navigation-width", 256, (value): value is number => typeof value === "number");\nwidth.set(320);',
    ],
  },
  responsive: {
    parts: [],
    examples: [
      'responsiveAttributes("data-size", { base: 16, 960: 48 }); // { "data-size": "16", "data-size-960": "48" }',
      'responsiveMap({ base: "vertical", 640: "horizontal" }, (each) => (each === "vertical" ? "top-to-bottom" : "left-to-right"));\n// { base: "top-to-bottom", 640: "left-to-right" }',
      'responsiveProperties("grid-columns", { base: 1, 960: 3 }, "none", (count) => `repeat(${count}, minmax(0, 1fr))`);\n// { style: { "--grid-columns-base": "repeat(1, minmax(0, 1fr))", "--grid-columns-960": "repeat(3, minmax(0, 1fr))" },\n//   attributes: { "data-grid-columns-960": "" } }',
      'const { style, attributes } = responsiveStyle([["grid-columns", columns, "none", tracks], ["grid-areas", areas, "none"]]);\n<Box {...attributes} style={style} />',
      'cssLength(240); // "240px"\ncssLength("16rem"); // "16rem"',
    ],
  },
  "responsive-property": { parts: [], examples: ['RESPONSIVE_PROPERTIES.includes("grid-columns"); // true'] },
  "screen-panel": {
    parts: ["focusable", "presence", "scroll-lock"],
    examples: ['<ScreenPanel open={open} onClose={() => setOpen(false)} label="On This Page">…</ScreenPanel>'],
  },
  "scroll-lock": { parts: [], examples: ["useScrollLock(open || leaving);"] },
  "scrolling-box": { parts: [], examples: ['@use "scrolling-box";'] },
  select: {
    parts: ["box", "control-aria", "field", "floating-variant", "listbox"],
    examples: [
      '<Select label="Month" name="month" placeholder="Choose a month" options={[{ value: "1", label: "January" }]} listbox={{ corner: "square" }} />',
    ],
  },
  separator: {
    parts: ["box", "gradient-line"],
    examples: ['<Separator />\n<Separator orientation="vertical" line="dashed" />'],
  },
  "side-column": {
    parts: ["button", "presence", "screen-panel", "remembered-value", "truncated-text"],
    examples: [
      'screenRange(); // "computer"',
      'snapWidth(70, 192, 480); // { state: "folded", width: 192 }',
      '// A shop\'s filters, beside its products: anything can go in it.\n<SideColumn side="start" label="Filters" storageKey="product-filter" words={words} folded={<FilterIcons />}>\n  <PriceRange … />\n  <CheckboxGroup … />\n</SideColumn>\n// On This Page, hidden at first on a tablet.\n<SideColumn side="end" label="On This Page" storageKey="page-outline" defaultStates={{ tablet: "hidden" }} words={words}>\n  <PageOutline … />\n</SideColumn>',
    ],
  },
  "skip-link": {
    parts: ["button", "box"],
    examples: [
      '<SkipLink label="Skip to the Content" />\n<SkipLink label="Skip to the Content" vertical="end" horizontal="center" />\n<main id="main">…</main>',
    ],
  },
  spinner: { parts: ["box", "presence"], examples: ["<Spinner />"] },
  "style-sheet": {
    parts: ["interface-configuration", "box-axis", "responsive-property", "interface-gradient"],
    examples: ['<style>{interfaceStyleSheet(defineInterface({ colors: { brand: { of: "blue" } } }))}</style>'],
  },
  "submenu-navigation": {
    parts: ["button", "truncated-text"],
    examples: [
      'const navigation = useSubmenuNavigation({ label: "Main", items, back: "Back to {name}", path });\nreturn (\n  <nav aria-label="Main">\n    {navigation.back && <div>{navigation.back}<span>{navigation.title}</span></div>}\n    {navigation.draw(false)}\n  </nav>\n);',
    ],
  },
  switch: {
    parts: ["box", "control-aria", "spinner"],
    examples: ['<Switch label="Email me" checked={on} onChange={async (next) => (await save(next)).ok} />'],
  },
  text: {
    parts: ["box"],
    examples: [
      'TEXT_KINDS.quote.element; // "blockquote"',
      '<Text kind="title">Account</Text>\n<Text>Press <Text kind="keyboard">Enter</Text> to <Text kind="strong">save</Text>.</Text>',
    ],
  },
  "top-layer": {
    parts: ["floating-pointer-place", "top-layer-position", "whole-pixel"],
    examples: [
      'const panel = useRef<HTMLDivElement>(null);\nuseTopLayer(panel, open, { matchWidth: true });\nreturn <div className={styles.anchor}><button>…</button>{open && <div ref={panel} popover="manual">…</div>}</div>;',
    ],
  },
  "top-layer-position": {
    parts: [],
    examples: [
      'const { top, left } = topLayerPosition(field.getBoundingClientRect(), { width: 240, height: 280 }, { width: 1280, height: 800 }, { horizontal: "aligned", vertical: "end" });',
    ],
  },
  "truncated-text": {
    parts: [],
    examples: [
      '<Button href="/en/portfolio/luis-pires-decor"><TruncatedText>Luis Pires Decor Website and Rebranding</TruncatedText></Button>',
    ],
  },
  "validity-message": {
    parts: [],
    examples: [
      'const portuguese = { ...DEFAULT_VALIDITY_MESSAGES, valueMissing: "Preencha este campo." };',
      'fillMessage("Use at least {minimum} characters.", { minimum: "8", length: 3 }); // "Use at least 8 characters."',
      'validityMessage(input); // "Use at least 8 characters (3 now)."\nvalidityMessage(input, { ...DEFAULT_VALIDITY_MESSAGES, valueMissing: "Preencha este campo." });',
    ],
  },
  "visually-hidden": { parts: [], examples: ['@use "visually-hidden";'] },
  "whole-pixel": { parts: [], examples: ["wholePixel(1231.5); // 1232", "wholePixelUp(313.5); // 314"] },
  "whole-pixel-place": {
    parts: ["whole-pixel"],
    examples: ["const dialog = useRef<HTMLDialogElement>(null);\nuseWholePixelPlace(dialog, open);"],
  },
};
