"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "@sharadox/icon-web-library/icon";
import { AnnouncementBar } from "@sharadox/sharadox-design-web-library/announcement-bar";
import { BAR_SURFACE } from "@sharadox/sharadox-design-web-library/bar-surface";
import { Box } from "@sharadox/sharadox-design-web-library/box";
import { boxAxes } from "@sharadox/sharadox-design-web-library/box-axis";
import { useBrowserCommunications } from "@sharadox/sharadox-design-web-library/browser-communication";
import { Button } from "@sharadox/sharadox-design-web-library/button";
import { ButtonDefault } from "@sharadox/sharadox-design-web-library/button-default";
import { Choice } from "@sharadox/sharadox-design-web-library/choice";
import { Code } from "@sharadox/sharadox-design-web-library/code";
import { highlightCode } from "@sharadox/sharadox-design-web-library/code-highlight";
import { CommunicationMenu } from "@sharadox/sharadox-design-web-library/communication-menu";
import { splitAria } from "@sharadox/sharadox-design-web-library/control-aria";
import { CopyButton } from "@sharadox/sharadox-design-web-library/copy-button";
import { CrossFade } from "@sharadox/sharadox-design-web-library/cross-fade";
import { Dialog } from "@sharadox/sharadox-design-web-library/dialog";
import { Field } from "@sharadox/sharadox-design-web-library/field";
import { floatingPointerPlace } from "@sharadox/sharadox-design-web-library/floating-pointer-place";
import { floatingVariant } from "@sharadox/sharadox-design-web-library/floating-variant";
import { focusedByPointer } from "@sharadox/sharadox-design-web-library/focus-source";
import { GlobalNavigation } from "@sharadox/sharadox-design-web-library/global-navigation";
import { IconChoice } from "@sharadox/sharadox-design-web-library/icon-choice";
import { DEFAULT_INTERFACE } from "@sharadox/sharadox-design-web-library/interface-configuration";
import { interfaceGradients } from "@sharadox/sharadox-design-web-library/interface-gradient";
import { DEFAULT_INTERFACE_WORDS } from "@sharadox/sharadox-design-web-library/interface-words";
import { Menu } from "@sharadox/sharadox-design-web-library/menu";
import { Popover } from "@sharadox/sharadox-design-web-library/popover";
import { relativeTime } from "@sharadox/sharadox-design-web-library/relative-time";
import { useRememberedValue } from "@sharadox/sharadox-design-web-library/remembered-value";
import { responsiveAttributes } from "@sharadox/sharadox-design-web-library/responsive";
import { RESPONSIVE_PROPERTIES } from "@sharadox/sharadox-design-web-library/responsive-property";
import { ScreenPanel } from "@sharadox/sharadox-design-web-library/screen-panel";
import { useScrollLock } from "@sharadox/sharadox-design-web-library/scroll-lock";
import { Select } from "@sharadox/sharadox-design-web-library/select";
import { Separator } from "@sharadox/sharadox-design-web-library/separator";
import { Spinner } from "@sharadox/sharadox-design-web-library/spinner";
import { interfaceStyleSheet } from "@sharadox/sharadox-design-web-library/style-sheet";
import { useSubmenuNavigation } from "@sharadox/sharadox-design-web-library/submenu-navigation";
import { Switch } from "@sharadox/sharadox-design-web-library/switch";
import { Text } from "@sharadox/sharadox-design-web-library/text";
import { topLayerPosition } from "@sharadox/sharadox-design-web-library/top-layer-position";
import { TruncatedText } from "@sharadox/sharadox-design-web-library/truncated-text";
import { validityMessage } from "@sharadox/sharadox-design-web-library/validity-message";
import { wholePixel, wholePixelUp } from "@sharadox/sharadox-design-web-library/whole-pixel";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { DESIGN } from "@sharadox/sharadox-web-library/content/design";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { DesignExampleProperties } from "@sharadox/sharadox-web-library/component/design-example/type";
import styles from "./index.module.scss";

type Words = typeof DESIGN.example;
type Say = (words: { en: string; pt: string }) => string;

/** What a function gives, worked out live: its call and its answer, as code. */
function Computed({ say, lines }: { say: Say; lines: string[] }) {
  return (
    <div className={`${styles.example} ${styles.column}`}>
      <p className={styles.note}>{say(DESIGN.example.computed)}</p>
      <Code language="ts">{lines.join("\n")}</Code>
    </div>
  );
}

/** A note that this very page is built with the piece. */
function ThisPage({ say, children }: { say: Say; children?: ReactNode }) {
  return (
    <div className={`${styles.example} ${styles.column}`}>
      <p className={styles.note}>{say(DESIGN.example.page)}</p>
      {children}
    </div>
  );
}

function DialogExample({ say, words }: { say: Say; words: Words }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        {say(words.open)}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} title={say(words.dialogTitle)} closeLabel={say(words.close)}>
        <p>{say(words.dialogText)}</p>
      </Dialog>
    </>
  );
}

function ScreenPanelExample({ say, words }: { say: Say; words: Words }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        {say(words.open)}
      </Button>
      <ScreenPanel open={open} onClose={() => setOpen(false)} label={say(words.dialogTitle)}>
        <p>{say(words.panelText)}</p>
        <Button variant="outlined" icon="close" onClick={() => setOpen(false)}>
          {say(words.close)}
        </Button>
      </ScreenPanel>
    </>
  );
}

function ChoiceExample({ say, words, icons }: { say: Say; words: Words; icons?: boolean }) {
  const [size, setSize] = useState("medium");
  const options = (["small", "medium", "large"] as const).map((value, index) => ({
    value,
    label: say(words[value]),
    icon: (["minus", "switch", "plus"] as const)[index]!,
  }));
  if (icons) return <IconChoice label={say(words.size)} options={options} value={size} onChange={setSize} />;
  return <Choice label={say(words.size)} options={options} value={size} onChange={setSize} />;
}

function PresenceExample({ say, words }: { say: Say; words: Words }) {
  const [count, setCount] = useState(3);
  return (
    <Button
      variant="outlined"
      icon="bell"
      indicator={{ count }}
      onClick={() => setCount(count === 0 ? 3 : 0)}
      aria-label={say(count === 0 ? words.show : words.hide)}
    >
      {say(count === 0 ? words.show : words.hide)}
    </Button>
  );
}

function RememberedExample({ say, words }: { say: Say; words: Words }) {
  const pressed = useRememberedValue(
    "design-example-pressed",
    0,
    (value): value is number => typeof value === "number",
  );
  return (
    <div className={`${styles.example} ${styles.column}`}>
      <Button variant="outlined" icon="plus" onClick={() => pressed.set(pressed.value + 1)}>
        {say(words.press)}
      </Button>
      <p className={styles.note}>{say(words.remembered).replace("{count}", String(pressed.value))}</p>
    </div>
  );
}

function ScrollLockExample({ say, words }: { say: Say; words: Words }) {
  const [locked, setLocked] = useState(false);
  useScrollLock(locked);
  useEffect(() => {
    if (!locked) return;
    const timer = setTimeout(() => setLocked(false), 3000);
    return () => clearTimeout(timer);
  }, [locked]);
  return (
    <Button variant="outlined" icon="lock" loading={locked} onClick={() => setLocked(true)}>
      {say(words.lock)}
    </Button>
  );
}

function CrossFadeExample({ say, words }: { say: Say; words: Words }) {
  const [shown, setShown] = useState("copy");
  return (
    <Button variant="outlined" onClick={() => setShown(shown === "copy" ? "check" : "copy")}>
      <CrossFade shown={shown} items={{ copy: <Icon name="copy" />, check: <Icon name="check" /> }} />
      {say(words.press)}
    </Button>
  );
}

function SubmenuExample({ locale, say }: { locale: Locale; say: Say }) {
  const navigation = useSubmenuNavigation({
    label: say(DESIGN.title),
    items: [
      { label: say(DESIGN.overview), href: `/${locale}${DESIGN.path}`, icon: "home" as const },
      {
        label: say(DESIGN.group.layout),
        items: [{ label: "Screen Panel", href: `/${locale}${DESIGN.component.path}/screen-panel` }],
      },
    ],
    back: "{name}",
    path: `/${locale}${DESIGN.path}`,
  });
  return (
    <nav aria-label={say(DESIGN.title)} className={`${styles.example} ${styles.column}`}>
      {navigation.back && (
        <div className={styles.example}>
          {navigation.back}
          <span>{navigation.title}</span>
        </div>
      )}
      {navigation.draw(false)}
    </nav>
  );
}

function CommunicationExample({ locale }: { locale: Locale }) {
  const [now] = useState(() => Date.now());
  const kept = useBrowserCommunications("design-example-communication", [
    { id: "1", title: "Welcome", text: "A communication with its actions.", time: now - 5 * 60_000 },
    { id: "2", title: "Read", text: "Pressing one marks it read.", time: now - 86_400_000, read: true },
  ]);
  const t = (words: { en: string; pt: string }) => translate(words, locale);
  const w = {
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
    confirmText: { en: "They can't be brought back.", pt: "Não podem ser recuperadas." },
    confirm: { en: "Delete All", pt: "Eliminar Todas" },
    cancel: { en: "Cancel", pt: "Cancelar" },
  };
  return (
    <CommunicationMenu
      communications={kept.communications}
      words={
        Object.fromEntries(Object.entries(w).map(([key, value]) => [key, t(value)])) as Record<keyof typeof w, string>
      }
      locale={locale}
      onReadChange={kept.setRead}
      onDelete={kept.remove}
      onReadAll={kept.readAll}
      onUnreadAll={kept.unreadAll}
      onDeleteAll={kept.removeAll}
    />
  );
}

function FocusSourceExample({ say }: { say: Say }) {
  const [source, setSource] = useState("…");
  return (
    <div className={`${styles.example} ${styles.column}`}>
      <Button variant="outlined" onFocus={() => setSource(focusedByPointer() ? "pointer" : "keyboard")}>
        {say(DESIGN.example.press)}
      </Button>
      <Code language="ts">{`focusedByPointer(); // ${source === "pointer"}${source === "…" ? " (focus the button)" : ""}`}</Code>
    </div>
  );
}

/**
 * A design system piece shown working, for its page on `/documentation/design`: the piece itself where it can stand alone (buttons,
 * choices, dropdowns, dialogs, the screen panel…), what it gives worked out live in the browser where it is a function
 * (`whole-pixel`, `relative-time`…), and, for the pieces this very page is built with (the header, the columns), a
 * note saying so. Nothing for a piece it doesn't know.
 *
 * @example
 * <DesignExample locale="en" piece="popover" />
 */
export function DesignExample({ locale, piece }: DesignExampleProperties) {
  const say: Say = (words) => translate(words, locale);
  const words = DESIGN.example;
  const [now] = useState(() => Date.now());
  const examples: Record<string, () => ReactNode> = {
    "announcement-bar": () => (
      <AnnouncementBar
        announcements={[{ id: "design-example", text: say(words.announcement) }]}
        label={say(words.announcement)}
        closeLabel={say(words.close)}
        storageKey="design-example-announcement-closed"
      />
    ),
    "application-body": () => <ThisPage say={say} />,
    "application-header": () => <ThisPage say={say} />,
    "application-layout": () => <ThisPage say={say} />,
    "bar-surface": () => (
      <Box {...BAR_SURFACE} variant="outlined" padding={16}>
        {say(words.panelText)}
      </Box>
    ),
    box: () => (
      <>
        {(["filled", "outlined", "transparent"] as const).map((variant) => (
          <Box key={variant} variant={variant} padding={16} glow={variant === "outlined"}>
            {variant}
          </Box>
        ))}
      </>
    ),
    "box-axis": () => (
      <Computed say={say} lines={[`boxAxes([16, 32, 48]).length; // ${boxAxes([16, 32, 48]).length}`]} />
    ),
    "browser-communication": () => <CommunicationExample locale={locale} />,
    button: () => (
      <>
        <Button>{say(words.save)}</Button>
        <Button variant="outlined" icon="pencil">
          {say(words.edit)}
        </Button>
        <Button square variant="transparent" icon="trash" aria-label={say(words.delete)} />
        <Button
          variant="outlined"
          justify="start"
          actions={<Button square variant="transparent" size={32} icon="trash" aria-label={say(words.delete)} />}
        >
          {say(words.actions)}
        </Button>
      </>
    ),
    "button-default": () => (
      <ButtonDefault.Provider value={{ variant: "transparent" }}>
        <Button>{say(words.save)}</Button>
        <Button>{say(words.edit)}</Button>
      </ButtonDefault.Provider>
    ),
    choice: () => <ChoiceExample say={say} words={words} />,
    code: () => (
      <Code
        language="tsx"
        copyable
        copyLabel={say(DESIGN.piece.copy)}
        copiedLabel={say(DESIGN.piece.copied)}
      >{`<Button>${say(words.save)}</Button>`}</Code>
    ),
    "code-highlight": () => (
      <Computed
        say={say}
        lines={[
          `highlightCode("const a = 1;", { language: "ts" }).language; // "${highlightCode("const a = 1;", { language: "ts" }).language}"`,
        ]}
      />
    ),
    "communication-menu": () => <CommunicationExample locale={locale} />,
    "control-aria": () => (
      <Computed
        say={say}
        lines={[
          `Object.keys(splitAria({ "aria-label": "Name", id: "a" }).aria); // ${JSON.stringify(Object.keys(splitAria({ "aria-label": "Name", id: "a" }).aria))}`,
        ]}
      />
    ),
    "copy-button": () => (
      <CopyButton value="contact@sharadox.com" label={say(DESIGN.piece.copy)} copiedLabel={say(DESIGN.piece.copied)} />
    ),
    "cross-fade": () => <CrossFadeExample say={say} words={words} />,
    dialog: () => <DialogExample say={say} words={words} />,
    field: () => (
      <Field label={say(words.email)} hint={say(words.emailHint)}>
        {(control) => <input {...control} type="email" />}
      </Field>
    ),
    "floating-frame": () => <PopoverExample say={say} words={words} />,
    "floating-pointer": () => <PopoverExample say={say} words={words} />,
    "floating-pointer-place": () => (
      <Computed
        say={say}
        lines={[
          `floatingPointerPlace({ left: 100, top: 0, right: 132, bottom: 32 }, { left: 40, top: 48, right: 200, bottom: 128 });`,
          `// ${JSON.stringify(floatingPointerPlace({ left: 100, top: 0, right: 132, bottom: 32 }, { left: 40, top: 48, right: 200, bottom: 128 }))}`,
        ]}
      />
    ),
    "floating-variant": () => (
      <Computed
        say={say}
        lines={[`floatingVariant({ variant: "transparent" }); // "${floatingVariant({ variant: "transparent" })}"`]}
      />
    ),
    "focus-source": () => <FocusSourceExample say={say} />,
    focusable: () => <DialogExample say={say} words={words} />,
    "form-context": () => (
      <Field label={say(words.email)} hint={say(words.emailHint)}>
        {(control) => <input {...control} type="email" required />}
      </Field>
    ),
    "global-navigation": () => (
      <GlobalNavigation
        label={say(DESIGN.title)}
        items={[
          { label: say(DESIGN.overview), href: `/${locale}${DESIGN.path}`, exact: true },
          {
            label: say(DESIGN.component.title),
            items: [{ label: "Button", href: `/${locale}${DESIGN.component.path}/button` }],
          },
        ]}
      />
    ),
    "glow-layer": () => (
      <Box variant="outlined" padding={16} glow={{ cursor: true }}>
        {say(words.press)}
      </Box>
    ),
    "gradient-line": () => <Separator color="gradient" />,
    "icon-choice": () => <ChoiceExample say={say} words={words} icons />,
    indicator: () => <PresenceExample say={say} words={words} />,
    "interface-configuration": () => (
      <Computed
        say={say}
        lines={[
          `Object.keys(DEFAULT_INTERFACE.colors).slice(0, 4); // ${JSON.stringify(Object.keys(DEFAULT_INTERFACE.colors).slice(0, 4))}`,
        ]}
      />
    ),
    "interface-gradient": () => (
      <Computed
        say={say}
        lines={[`interfaceGradients(DEFAULT_INTERFACE).length; // ${interfaceGradients(DEFAULT_INTERFACE).length}`]}
      />
    ),
    "interface-gradients": () => <Separator color="gradient" />,
    "interface-style": () => <ThisPage say={say} />,
    "interface-words": () => (
      <Computed
        say={say}
        lines={[`DEFAULT_INTERFACE_WORDS.validity.valueMissing; // "${DEFAULT_INTERFACE_WORDS.validity.valueMissing}"`]}
      />
    ),
    listbox: () => <SelectExample say={say} words={words} locale={locale} />,
    "local-navigation": () => <ThisPage say={say} />,
    menu: () => (
      <Menu
        variant="outlined"
        items={[
          { label: say(words.edit), icon: "pencil" },
          { type: "separator" },
          { label: say(words.delete), icon: "trash" },
        ]}
      >
        {say(words.actions)}
      </Menu>
    ),
    modal: () => <DialogExample say={say} words={words} />,
    "page-outline": () => <ThisPage say={say} />,
    popover: () => <PopoverExample say={say} words={words} />,
    presence: () => <PresenceExample say={say} words={words} />,
    "relative-time": () => (
      <Computed
        say={say}
        lines={[
          `relativeTime(Date.now() - 5 * 60_000, Date.now(), "${locale}"); // "${relativeTime(now - 5 * 60_000, now, locale)}"`,
        ]}
      />
    ),
    "remembered-value": () => <RememberedExample say={say} words={words} />,
    responsive: () => (
      <Computed
        say={say}
        lines={[
          `responsiveAttributes("size", { base: 16, 960: 48 }); // ${JSON.stringify(responsiveAttributes("size", { base: 16, 960: 48 }))}`,
        ]}
      />
    ),
    "responsive-property": () => (
      <Computed
        say={say}
        lines={[`RESPONSIVE_PROPERTIES.slice(0, 3); // ${JSON.stringify(RESPONSIVE_PROPERTIES.slice(0, 3))}`]}
      />
    ),
    "screen-panel": () => <ScreenPanelExample say={say} words={words} />,
    "scroll-lock": () => <ScrollLockExample say={say} words={words} />,
    "scrolling-box": () => <SelectExample say={say} words={words} locale={locale} />,
    select: () => <SelectExample say={say} words={words} locale={locale} />,
    separator: () => (
      <div className={`${styles.example} ${styles.column}`}>
        <Separator />
        <Separator line="dashed" />
      </div>
    ),
    "side-column": () => <ThisPage say={say} />,
    "skip-link": () => <ThisPage say={say} />,
    spinner: () => <Spinner />,
    "style-sheet": () => (
      <Computed
        say={say}
        lines={[`interfaceStyleSheet(DEFAULT_INTERFACE).length; // ${interfaceStyleSheet(DEFAULT_INTERFACE).length}`]}
      />
    ),
    "submenu-navigation": () => <SubmenuExample locale={locale} say={say} />,
    switch: () => <Switch label={say(words.notify)} defaultChecked />,
    text: () => (
      <div className={`${styles.example} ${styles.column}`}>
        <Text kind="title">{say(DESIGN.title)}</Text>
        <Text>{say(words.dialogText)}</Text>
      </div>
    ),
    "top-layer": () => <PopoverExample say={say} words={words} />,
    "top-layer-position": () => (
      <Computed
        say={say}
        lines={[
          `topLayerPosition({ left: 100, top: 100, width: 32, height: 32 }, { width: 160, height: 80 }, { width: 800, height: 600 }, { horizontal: "center", vertical: "end" });`,
          `// ${JSON.stringify(topLayerPosition({ left: 100, top: 100, width: 32, height: 32 }, { width: 160, height: 80 }, { width: 800, height: 600 }, { horizontal: "center", vertical: "end" }))}`,
        ]}
      />
    ),
    "truncated-text": () => <TruncatedText className={styles.truncated}>{say(words.long)}</TruncatedText>,
    "validity-message": () => <ValidityExample say={say} />,
    "visually-hidden": () => (
      <Button square variant="outlined" icon="bell" aria-label={say(words.notify)}>
        {null}
      </Button>
    ),
    "whole-pixel": () => (
      <Computed
        say={say}
        lines={[`wholePixel(1231.5); // ${wholePixel(1231.5)}`, `wholePixelUp(313.5); // ${wholePixelUp(313.5)}`]}
      />
    ),
    "whole-pixel-place": () => <DialogExample say={say} words={words} />,
  };
  const example = examples[piece];
  if (example === undefined) return null;
  return (
    <div data-design-example={piece} className={styles.example}>
      {example()}
    </div>
  );
}

function PopoverExample({ say, words }: { say: Say; words: Words }) {
  return (
    <Popover
      trigger={(attributes) => (
        <Button variant="outlined" {...attributes}>
          {say(words.share)}
        </Button>
      )}
    >
      {({ close }) => (
        <>
          <CopyButton
            value="https://sharadox.com"
            label={say(DESIGN.piece.copy)}
            copiedLabel={say(DESIGN.piece.copied)}
          />
          <Button variant="transparent" onClick={close}>
            {say(words.done)}
          </Button>
        </>
      )}
    </Popover>
  );
}

function SelectExample({ say, words, locale }: { say: Say; words: Words; locale: Locale }) {
  const months = Array.from({ length: 12 }, (_, index) => ({
    value: String(index + 1),
    label: new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(2027, index, 1)),
  }));
  return <Select label={say(words.month)} options={months} defaultValue="1" />;
}

function ValidityExample({ say }: { say: Say }) {
  const [message, setMessage] = useState("");
  return (
    <div className={`${styles.example} ${styles.column}`}>
      <input
        type="email"
        defaultValue="not an email"
        aria-label={say(DESIGN.example.email)}
        ref={(input) => {
          if (input && message === "") setMessage(validityMessage(input));
        }}
      />
      <Code language="ts">{`validityMessage(input); // "${message}"`}</Code>
    </div>
  );
}
