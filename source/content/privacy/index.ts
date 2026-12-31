import type { PrivacyOptions } from "@sharadox/privacy-web-library/privacy-policy/type";
import { SITE } from "@sharadox/sharadox-web-library/content/site";

/** The privacy policy page: its path after the locale, title and description. */
export const PRIVACY_PAGE = {
  path: "/privacy",
  title: { en: "Privacy Policy", pt: "Política de Privacidade" },
  eyebrow: { en: "Your data", pt: "Os seus dados" },
  description: {
    en: "What sharadox.com collects, why, who handles it, and your rights.",
    pt: "O que o sharadox.com recolhe, porquê, quem o trata, e os seus direitos.",
  },
} as const;

/**
 * What sharadox.com really collects and who handles it: the contact form (checked for bots by Vercel BotID), the
 * Sharadox Accounts on their own site, account.sharadox.com (account-web-library's model: Authentication Codes by
 * email, Authenticator Applications, Avatars in Amazon S3, a Sign In's Access kept in a cookie for every sharadox.com
 * site, Punishments, deletion after 2 years without signing in after warnings at 6, 3 and 1 months, daily encrypted
 * backups kept 35 days), and the language, style and accounts it remembers.
 * Change it whenever any of that changes, and move `updated` to that day. The registered name, tax number and full
 * address of the business belong in `controller` once confirmed.
 */
export const PRIVACY: PrivacyOptions = {
  controller: {
    name: SITE.name,
    address: "Algarve, Portugal",
    email: SITE.email,
    website: SITE.url,
  },
  updated: "2026-12-31",
  consentRecord: true,
  contactForm: {
    fields: [
      { en: "your name", pt: "o seu nome" },
      { en: "company", pt: "empresa" },
      { en: "email", pt: "email" },
      { en: "what you need", pt: "o que precisa" },
      { en: "your message", pt: "a sua mensagem" },
    ],
  },
  remembered: [
    { en: "the language you chose", pt: "o idioma que escolheu" },
    { en: "the style you chose", pt: "o estilo que escolheu" },
    {
      en: "the accounts you sign in to on this browser, for every Sharadox site at sharadox.com",
      pt: "as contas em que entra neste navegador, para todos os sites da Sharadox em sharadox.com",
    },
    {
      en: "your layout's choices (the side columns' widths and states, and whether the header hides as you scroll), the communications you read or deleted, and the announcements you closed",
      pt: "as escolhas do seu layout (a largura e o estado das colunas laterais, e se o cabeçalho se esconde ao deslizar), as comunicações que leu ou eliminou, e os anúncios que fechou",
    },
  ],
  botCheck: true,
  accounts: {
    cookieDays: 400,
    backupDays: 35,
    inactivityYears: 2,
    inactivityWarningMonths: [6, 3, 1],
    punishments: true,
  },
  recipients: [
    {
      name: "Vercel",
      purpose: {
        en: "hosts the website and its Accounts, and checks that the forms are sent by a person, not a bot",
        pt: "aloja o website e as suas Contas, e verifica que os formulários são enviados por uma pessoa, e não por um robô",
      },
      location: { en: "United States", pt: "Estados Unidos" },
    },
    {
      name: "Neon",
      purpose: { en: "keeps the Accounts' database", pt: "guarda a base de dados das Contas" },
      location: { en: "United States", pt: "Estados Unidos" },
    },
    {
      name: "Amazon Web Services",
      purpose: {
        en: "sends the form's messages and the Accounts' emails (Authentication Codes and notices, such as inactivity warnings), keeps the Avatars, and keeps the database's encrypted backups in a storage place of their own for 35 days",
        pt: "envia as mensagens do formulário e os emails das Contas (Códigos de Autenticação e avisos, como os de inatividade), guarda os Avatares, e guarda as cópias de segurança cifradas da base de dados num local próprio durante 35 dias",
      },
      location: { en: "United States", pt: "Estados Unidos" },
    },
    {
      name: "Proton",
      purpose: {
        en: "hosts the mailbox the messages arrive in",
        pt: "aloja a caixa de correio onde chegam as mensagens",
      },
      location: { en: "Switzerland", pt: "Suíça" },
    },
  ],
};
