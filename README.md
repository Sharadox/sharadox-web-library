# @sharadox/sharadox-web-library

Everything that makes sharadox.com Sharadox: its content in English and Portuguese, branded components, the Sharadox styles and design helpers, and the contact-form configuration. It is imported by [sharadox-web-application](https://github.com/Sharadox/sharadox-web-application), which keeps only routes and configuration.

Everything generic comes from the open-source Sharadox libraries, configured here:

| Need                                        | Library                                      |
| ------------------------------------------- | -------------------------------------------- |
| Languages, translations, language links     | `@sharadox/internationalization-web-library` |
| Metadata, structured data, share images     | `@sharadox/metadata-web-library`             |
| Styles (Black, White, System)               | `@sharadox/style-web-library`                |
| Cookie panel                                | `@sharadox/consent-web-library`              |
| Phone menu behavior                         | `@sharadox/menu-web-library`                 |
| Complaints book, consumer dispute notice    | `@sharadox/legal-web-library`                |
| Reveal, scroll-lit words, counters, marquee | `@sharadox/animation-web-library`            |
| Active section                              | `@sharadox/scroll-web-library`               |
| Spotlight, tilt                             | `@sharadox/pointer-web-library`              |
| Contact form action                         | `@sharadox/form-web-library`                 |
| The 3D globe                                | `@sharadox/globe-web-library`                |
| Utilities (`separated`, `classNames`…)      | `@sharadox/web-library`                      |

## What is here

- **`content/`:** all copy and settings, one topic per folder.
  - `locale`: `LOCALES`, built with `defineLocales`.
  - `style`: `STYLES`, with Black and White in the color group; colors live only here.
  - `slogan`: `SLOGAN` (one sentence, always with its full stop) and `SLOGAN_LINES` (the hero's lines, the single source of its words).
  - `section`: `SECTION`, each home-page section's id and name, used by navigation, footer, section indicator and headings.
  - `action`: shared calls to action (`ACTION.startProject`).
  - `language`: `LANGUAGE`, the switches' label and each language's own name.
  - `consent`: the cookie panel's one category (required: language and style), so it only tells, with Got It and Details.
  - `page`: `sitePages(locale)` and `sitePage(locale, path)`, every page of sharadox.com with its own title and description, the one place its metadata and its share cards read them from (the home page has no title there: its card is the slogan).
  - `contact`, `services`, `site`, `globe`, and so on.
- **One source for shared copy:** text used in more than one place lives in its own content module and is imported, never retyped.
- **`component/`:** the page's branded parts:
  - the account on every page (`PageFrame`'s `account`): the bar's Sign In button (signed out) or bell and Avatar (signed in), and the footer's Account link, read in the browser from account.sharadox.com on the same branch (`remoteAccount`); the account site passes its own slots, `mainSite` (sharadox.com on the same branch, where the sections, license and privacy lead) and `product` (`account`: the lockup "[icon] Sharadox / Account" as two links). Its content: `content/account`, `content/account-rule` (the Rules and `accountWords`), `content/interface-theme`, `component/application-frame`.
  - the Sharadox products in the account system, plain data both the account site and each product pass to account-web-library (no account-web-library version beyond this library's range is needed):
    - `content/product-application`: `CALENDAR_APPLICATION` (`sharadox-calendar-web-application`: Action `calendar` in every way and `account-key` create and read, Index Role `calendar-index`, parent `ACCOUNT_APPLICATION.identifier`, rolePrefix `calendar`, languages `["pt"]`), `CREDENTIALS_APPLICATION` (the same with `credentials`), and `PRODUCT_APPLICATIONS` (both, in order), each a `SubApplicationSetUp` for `setUpSubApplication` or `prepareAccountSystem`'s `subApplications`. Calendar's adds `communications: [EVENT_REMINDER]` where it is used.
    - `content/event-reminder`: `eventReminder(shapes)` → Calendar's `event-reminder` Communication (`EventReminderDeclaration`): strict values `{ startsAt, timeZone, allDay, address }` checked by the shapes passed in (account-web-library's `/communication-value-shape`, `CommunicationValueShapes`), and its words in English and Portuguese ("You have an event at 14:00", "Tem um evento às 14:00", all day "You have an all-day event today", "Tem um evento de dia inteiro hoje"; the subject in Title Case; the button "Open Your Calendar", "Abrir o Seu Calendário"), the time on a 24-hour clock in the event's time zone. Never what the event is. Types `EventReminderValues`, `EventReminderMessage`.

      ```ts
      import { declareCommunication } from "@sharadox/account-web-library/declared-communication";
      import * as shapes from "@sharadox/account-web-library/communication-value-shape";
      import { eventReminder } from "@sharadox/sharadox-web-library/content/event-reminder";
      import { CALENDAR_APPLICATION } from "@sharadox/sharadox-web-library/content/product-application";

      export const EVENT_REMINDER = declareCommunication(eventReminder(shapes));
      await setUpSubApplication(server, { ...CALENDAR_APPLICATION, communications: [EVENT_REMINDER] });
      ```

    - `content/product-communication`: `productCommunicationWords(locale)` (the names, by `sharadox-calendar-web-application.event-reminder` for the bell and by `event-reminder` for the Communications screen; `accountWords` includes them) and `productCommunicationDescriptions(locale)` (one line each, for `CommunicationList`'s `descriptions`).
  - grid frame, `Cross` marks, navigation (below 1100px its links open in a menu under the bar, in the bar's frosted background, scrolling when it doesn't fit, as on a phone held sideways) and footer (the Sharadox logotype from `@sharadox/sharadox-brand-web-library` with Start a Project, the services, the studio, the language and style; with Back to top under the style switch; then a centered row of everything legal: the copyright, the dispute notice, the links)
  - hero and its guides (on wide screens a little shorter than the screen, so the service index shows at its bottom; the copy in the middle of the space under the bar, the globe centered on it), service index, `About` (a sentence lighting up as it scrolls, then the brand online beside the platform that runs the business, whose live panel, once in view, has a pointer click through its activity log, a project (ticking a task) and a client (charts), reading details as it goes), and Services: four groups of cards (Web, Desktop & Mobile, Creative, Marketing), each card with its own animated 3D object (`service-object`, in CSS 3D, turning towards the pointer), a description and a button that starts that project; rows of three, with a row of two (or two rows of two) when the count needs it; `ServiceUnlisted`, the invitation for ideas none of them name, is a section of its own placed after the capabilities; `Portfolio` (each project's first screen on a computer and a phone beside its story, details and chips of the services we made, leading to its own page) and `ProjectPage` (that page: the story, then chapters showing the client website's own components live, given by the site; the visit link only at the end)
  - capabilities sheet (headed by the same `ServiceShortcut`s as under the hero, which stay in view under the bar, and shorter columns run on in empty ruled cells; with what's always included under it), `Faq` (questions that open to their answers, native `details`, with their FAQPage structured data), process (each dot lights as the line reaches it, measured by `process/stop-measure`), contact (the invitation and the direct email over a wide form: the visitor's details, the message and Send on the left, the choices on the right), section indicator (in the margin right of the frame: the rail along the line, ticks and numbers out from it, names to the right, ending at the window's edge when there isn't room; nothing shifts when the section changes; ticks only where the margin is narrow), style switch
  - `Consent`, the Sharadox cookie panel (reopened by the footer's Cookie Preferences), loaded only when it has to show (a visit without an answer, or Cookie Preferences); a site that keeps something of its own in the browser lists it under Required with `storage` (`PageFrame`'s `storage`: `{ name, place: "local-storage" | "session-storage" | "indexed-database" | "cookie", text: { en, pt } }[]`, shown as "This site also keeps: <name> (<where>): <text>"), and the footer's legal parts: Portugal's complaints book and the Algarve's consumer dispute notice (CIMAAL)
  - the Sharadox wrapper around the shared globe, structured data, `renderShareImage()` (every page's own share card, "Atlas": sharadox.com's hero as a card, on black its dotted globe turned to the Algarve with white arcs from Almancil to the world and its dashed guide lines; on the left the logotype, or with `product` a product's lockup ("[icon] Sharadox / Design"), or for a `path` in a main section its lockup ("[icon] Sharadox / Portfolio"), then the slogan in the hero's lines on the home page (shrunk to fit in Portuguese), or the page's title, balanced, and its description in the middleground, each up to three lines ending at a word, and the site's address, `site`, sharadox.com by default; each page segment's `opengraph-image` in the application draws them with metadata-web-library's `pageShareImage`, and Next.js names them), `renderSocialImage()` (images to post on social media: the brand's rounded icon in white on black, landscape and portrait, alone or with the hero's three lines; the application serves them at `/<locale>/social/<name>`), `llmsText()` for `/llms.txt`
  - `PrivacyPage`: the privacy policy's body (`content/privacy`, written by `@sharadox/privacy-web-library`), at `/<locale>/privacy`, linked from the footer; `remembered` adds what else a site of the family keeps in the browser, and `policy` replaces the whole policy for one with its own controller (micaelpires.com)
  - `License`: the license page's body, rendered from the license's Markdown
  - `NotFound`: the 404 screen, a giant 404 whose zero is the live globe, with the failed request and the way back (put `ServiceIndex base="/<locale>"` under it); its entrance is CSS, so it needs no animation library. A not-found page belongs to every page's boundary: draw it on the server (a product site reads its path with `readPath()`), or its frame ships with every page
- **Service card buttons:** each card's button scrolls to the contact form and ticks that card's choice (`requestContactNeeds`, the card's `key` in `content/services`), which glows for a moment. The form's choices come from the same cards, grouped like the services, then Something Else ("I don't know what I need", "What I need is not listed", which the invitation after the services ticks).
- **Contact form checks:** it needs a name, an email or a phone (or both, each valid), at least one choice and a message of at least 20 characters (`utility/contact-problem`, the same rules the server applies). It says what's missing under each field before anything is sent.
- **`action/contact-send`:** `sendContact(form, ip)`, the shared contact action set up for Sharadox ("Contact · Name (Company)" subjects, sent to contact@sharadox.com as "Sharadox"), with the form's rules, 5 messages an hour per address and 50 emails a day from everyone together, so a flood can't run up the email bill. What Vercel BotID calls a bot is refused before anything is counted or sent; the site protects the form's submissions with form-web-library's `protectFormSubmissions` in `src/instrumentation-client.ts`.
- **Header logos** (owner's rule, 2026-12-26): `component/logo` `Logo({ product? })` is every Sharadox site's logo at
  its one size (28px high, `$height` in its stylesheet), the same on phones: the Sharadox logotype, or for a product
  with a header icon (`utility/product-lockup-check` `hasProductLockup(product)`: Sharadox Calendar, Sharadox
  Credentials) its lockup, "[icon] / [product icon] Calendar". `Wordmark({ href, home?, product?, locale? })` puts it
  in the header: an owner's site, and every site or section that isn't a product (sharadox.com, the account, the
  Portfolio), shows the plain logotype as one link to Sharadox's home (`home`, sharadox.com on the same branch, else
  `href`), named "Sharadox Home"; a product shows sharadox-brand-web-library's `SharadoxProductLockup` in its three
  parts, the owner's icon (a link to Sharadox's home), the slash (decoration) and the product's icon and name (a link
  to `href`, "Sharadox Calendar Home"), names from `content/logo` `LOGO`. Share cards (`shareCardLogo`) follow the
  same rule. A new product is declared in the brand library (its name, its header icon); nothing here changes.
- **`utility/`:** `brandedEmail()` and `brandedEmailImages()` (any email in email-web-library's one layout, with Sharadox's logotype at the top left: black with a white outline, white in dark themes), `contactProblems()` (what the contact form still lacks), `requestContactNeeds()`, and the share card's pieces: `lines()` (a text broken into lines satori draws with even gaps, each line one run of no-break spaces, the last two words together, balanced if asked, ending at a word with an ellipsis past `most` lines), `fittedSize()` (the largest size at which lines fit a width), `textWidth()` (a text's width in Geist, from `content/font-advance`, which `fontAdvanceRead()` reads from the fonts), `shareCardLogo()`, `shareCardBackground()` (the globe background, written as `asset/share-card-background/index.png` with `pngEncode()`).
- **`style/token`:** Sass helpers (`tint()`, `shade()`, `dashed()`, `on-scroll()`, `below()`, `skip-entrance()`) used by every component's styles. `skip-entrance` marks a time-based entrance animation so it shows its final state at once after a language switch.
- **`style/object`:** the 3D objects' helpers (`centered()`, `face()`, `loop()`) and their one palette, so every object reads alike in every style: opaque surfaces (`surface()`, `$surface`, `$raised`) with one hairline `$edge`, and details by role (`$hint`, `$faint`, `$detail`, `$strong`, `$glow`); the point of the moment is the full foreground color.
- **Centered by default:** sharadox-web-application's global styles start every box centered (text, free space on both axes, items across the line). Components state any other alignment (left text, items starting on the left, stretched columns), so they look the same whether or not the default is there.
- **Language switch:** the page is rebuilt in place without replaying entrances (hero, 404, guides, service row and visuals), the globe keeps turning from where it was, and changed text animates (the application adds `LocaleTransitionStyle` in `<head>`).

## Use in the application

```tsx
import { Hero } from "@sharadox/sharadox-web-library/component/hero";
import { LOCALES } from "@sharadox/sharadox-web-library/content/locale";
import { STYLES } from "@sharadox/sharadox-web-library/content/style";
```

- **Sass:** `@use "style/token" as *;` works once `node_modules/@sharadox/sharadox-web-library/distribution` is on the Sass load path (`@sharadox/next-js-configuration-web-library` does this).
- **Another site of the family** (micaelpires.com): `PageFrame`'s `navigation` (`logo`, `links` (`[]` for none), `action` (`null` for none), `styles`) and `footer` (`brand`: `{ name, logo, email, founded, slogan?, social?, socialLabel? }`, `sections: false` without the Services and Studio columns, `license: false` without the license link, `credit` for the "Website by [Sharadox]" line, `styles`) give it Sharadox's bar and footer with its own identity. `content/style`'s `CORNER_STYLES` adds a corner style group (square, rounded, circle; `data-style-corner`, `--corner-radius`) to Sharadox's color styles, and `CornerSwitch` picks it, beside the color switch in the bar, the phone menu and the footer.
- **The base stylesheet:** `style/base` is sharadox.com’s global stylesheet (fonts, spacing, centered boxes, element defaults, focus ring, selection, reduced motion) as a Sass mixin; a site of the family includes it in its own global stylesheet (`@use "style/base" as *; @include base;`), so no library imports global CSS.
- **Speed:** the bar is drawn on the server; only its behavior (`navigation/bar`, `NavigationBar`) runs in the browser, and the phone menu with its animations (`navigation/menu`) loads when it first opens; the cookie panel loads only when it shows. A page of the frame alone ships no animation library.
- **Pages other than home:** pass `path` (for example `"/license"`) to `Navigation` and `Footer`, so section links lead back to the home page and the language links stay on the page.
- **A product's own site** (credentials.sharadox.com, calendar.sharadox.com), the same code for each, given its label (`"credentials"`):
  - `utility/product-address`: `productUrl(product)` (`https://<product>.sharadox.com`), `productAddresses(product, environment?)` → `{ main, account, product }` on the deployment's own branch, `productSignInAddress(locale, product, environment?)` (signing in on the account site of the same branch, coming back to the product).
  - `utility/product-security-header`, on web-library's `security/content-security-policy` and `security/security-header`: `productAccountOrigin(host, environment?)` (the account site of the request's branch, read from its host for any product: `development.calendar.sharadox.com` → `https://development.account.sharadox.com`; production always `https://account.sharadox.com`), `productContentSecurityPolicy({ nonce, host, environment?, development?, connect? })` (the strict policy, that account origin allowed for reading, pictures and forms; `connect` adds exact https origins the page reaches itself, to `connect-src` only, checked by web-library; on preview deployments, `VERCEL_ENV` "preview", the Vercel Toolbar too, through web-library's `vercelToolbar`; production and local stay strict), `productSecurityHeaders({ allowed? })` and `PRODUCT_ALLOWED_FEATURES` (passkeys and copying) for next.config's `headers()`.
  - `utility/product-proxy`: `productProxy(request, { connect? })` (`connect` passed to the policy) and `NONCE_HEADER` (`x-nonce`): the site's `src/proxy.ts` is `export function proxy(request: NextRequest) { return productProxy(request); }` with its own `config` matcher (`["/((?!_next/|.*\\.[A-Za-z0-9]+$).*)"]`). `utility/nonce-read`: `readNonce()`, the page's nonce for its own inline elements. `PATH_HEADER` (`x-path`) and `utility/path-read`: `readPath()`, the page's own path, for a not-found page drawn on the server (it gets no route parameters).
  - The page pieces, every word given: `ProductHero({ eyebrow, title, description, primary: { label, href }, secondary?, note?, visual? })` (the first screen, the page's one `h1`), `PageHeading({ eyebrow, title, description })` (another page's opening), `ContentSection({ id, eyebrow, title, description, children })` (a `Section` named by its heading, `aria-labelledby` `<id>-heading`), `FeatureGrid({ items: { key, icon, title, text }[], label, emphasized? })`, `StepList({ steps: { key, title, text }[], label })`, `MarkList({ items: { text, icon, mark? }[], label })`. `Section` takes `labelledBy` (the id of its heading) for that.
  - The footer's `privacyAddress` and `licenseAddress` (through `PageFrame`'s `footer`) lead its Privacy Policy and License links to the site's own pages (`/<locale>/privacy`); sharadox.com's by default.
  - The globe's land dots ship in the package (`content/static-file`'s `STATIC_FILE_SHIPPED.globeLandPoints`, `distribution/asset/globe/land.bin`); a site with the 404 globe copies them at install, served at `STATIC_FILE.globeLandPoints` (`/source/globe/land.bin`): `"prepare": "… && mkdir -p public/source/globe && cp node_modules/@sharadox/sharadox-web-library/distribution/asset/globe/land.bin public/source/globe/"`.
- **License page:** `<License locale={locale} markdown={…} />` with `source/license/portuguese.md` for Portuguese (binding) and `source/license/english.md` for English; the footer links to `/<locale>/license`.
- **Contact:** the application's server action reads the visitor's IP address and calls `sendContact(form, ip)`.

## Develop

- **Checks:** `pnpm verify` runs formatting, lint, type-check, tests at 100% coverage and the build (`library-build`).
- **Generated files** (never edited by hand; a test checks each against what its generator makes): `pnpm share-card-background:build` draws the share card's background (`source/asset/share-card-background/index.png`, from globe-web-library's land dots), and `pnpm font-advance:build` reads Geist's advances from `source/asset/font` into `source/content/font-advance`.
- **How the tests run:** components render in a browser-like environment (`test-fixture/browser`), the whole page renders in both languages, and the contact email is checked against a local SMTP server.
- **Flow:** branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

The source can be read and verified, but it is **not open source**: Licença de Código Verificável Sharadox (Sharadox Verifiable Source License), versão 0.3.0. See [LICENSE.md](LICENSE.md): the [Portuguese text](source/license/portuguese.md) is the binding one, the [English translation](source/license/english.md) is for convenience. The Sharadox name, brand and design are reserved.
