import { accountIdentifierWords } from "@sharadox/account-web-library/identifier-words";
import type { IdentifierWords } from "@sharadox/account-web-library/identifier-words/type";
import type { PreparedRule } from "@sharadox/account-web-library/account-prepare/type";
import { BAN_PUNISHMENT } from "@sharadox/account-web-library/account-application-identifier";
import { ACCOUNT_APPLICATION } from "@sharadox/sharadox-web-library/content/account";
import { productCommunicationWords } from "@sharadox/sharadox-web-library/content/product-communication";
import type { Locale } from "@sharadox/sharadox-web-library/content/locale/type";
import type { AccountRule } from "@sharadox/sharadox-web-library/content/account-rule/type";

const DAY = 86_400;

/**
 * The public Rules of Sharadox accounts and the Ban for breaking each: short, the same for everyone, and proportionate
 * (only what can't be undone is permanent). The account server stores them as identifiers in the site's Application
 * when it starts (`preparedRules`, each Ban a Punishment); these words are what the Rules page and every Punishment
 * show.
 */
export const ACCOUNT_RULES: readonly AccountRule[] = [
  {
    identifier: "spam",
    banSeconds: 7 * DAY,
    title: { en: "Spam and Fake Activity", pt: "Spam e Atividade Falsa" },
    description: {
      en: "No mass or automated messages, advertising nobody asked for, or fake requests.",
      pt: "Nada de mensagens em massa ou automáticas, publicidade que ninguém pediu, ou pedidos falsos.",
    },
  },
  {
    identifier: "offensive-profile",
    banSeconds: 7 * DAY,
    title: { en: "Offensive Names and Avatars", pt: "Nomes e Avatares Ofensivos" },
    description: {
      en: "No hateful, sexual, violent or insulting Names, Identifiers or Avatars.",
      pt: "Nada de Nomes, Identificadores ou Avatares de ódio, sexuais, violentos ou insultuosos.",
    },
  },
  {
    identifier: "harassment",
    banSeconds: 30 * DAY,
    title: { en: "Harassment and Threats", pt: "Assédio e Ameaças" },
    description: {
      en: "Treat our team and other people with respect: no insults, threats, or messages to someone who asked you to stop.",
      pt: "Trate a nossa equipa e as outras pessoas com respeito: sem insultos, ameaças, ou mensagens a quem lhe pediu para parar.",
    },
  },
  {
    identifier: "impersonation",
    banSeconds: 30 * DAY,
    title: { en: "Pretending to Be Someone Else", pt: "Fazer-se Passar por Outra Pessoa" },
    description: {
      en: "Don't use a Name, Identifier or Avatar that passes you off as another person, another company or Sharadox itself. Nicknames are welcome.",
      pt: "Não use um Nome, Identificador ou Avatar que o faça passar por outra pessoa, outra empresa ou pela própria Sharadox. Alcunhas são bem-vindas.",
    },
  },
  {
    identifier: "punishment-evasion",
    banSeconds: 90 * DAY,
    title: { en: "Getting Around a Punishment", pt: "Contornar uma Punição" },
    description: {
      en: "While a Punishment lasts, don't open or use another account to get around it. Ask for a Punishment Review instead.",
      pt: "Enquanto uma Punição durar, não abra nem use outra conta para a contornar. Em vez disso, peça uma Revisão de Punição.",
    },
  },
  {
    identifier: "service-attack",
    banSeconds: null,
    title: { en: "Attacking the Service", pt: "Atacar o Serviço" },
    description: {
      en: "Don't try to get into other people's accounts, overload the service, or get around its protections. Found a weakness? Tell us instead, through the contact in our security.txt.",
      pt: "Não tente entrar nas contas de outras pessoas, sobrecarregar o serviço ou contornar as suas proteções. Encontrou uma falha? Diga-nos, pelo contacto no nosso security.txt.",
    },
  },
  {
    identifier: "illegal-content",
    banSeconds: null,
    title: { en: "Illegal Content", pt: "Conteúdo Ilegal" },
    description: {
      en: "Nothing against Portuguese or European Union law, including someone else's personal data or work shared without their permission.",
      pt: "Nada contra a lei portuguesa ou da União Europeia, incluindo dados pessoais ou trabalho de outra pessoa partilhados sem a sua autorização.",
    },
  },
];

/** The words of the public Rules page and of Punishments. */
export const ACCOUNT_RULE_PAGE = {
  eyebrow: { en: "Rules", pt: "Regras" },
  title: { en: "The Rules", pt: "As Regras" },
  text: {
    en: "The same for everyone, with the same Punishment for the same Rule. Every Punishment names the Rule it was for, and you can ask for a Punishment Review up to two times.",
    pt: "Iguais para todos, com a mesma Punição para a mesma Regra. Cada Punição indica a Regra em causa, e pode pedir uma Revisão de Punição até duas vezes.",
  },
} as const;

/**
 * The Rules as the account system stores them (`prepareAccountSystem`'s `rules`): each identifier carrying the Ban
 * Punishment (`ban`, which gives the Ban Role) for its time (null seconds: permanent).
 *
 * @example
 * await prepareAccountSystem(server, { owner, rules: preparedRules() });
 */
export function preparedRules(): PreparedRule[] {
  return ACCOUNT_RULES.map(({ identifier, banSeconds }) => ({
    identifier,
    punishments: [{ identifier: BAN_PUNISHMENT, seconds: banSeconds }],
  }));
}

/**
 * Every word the account's screens need for identifiers (`IdentifierWords`): the account system's own Actions,
 * Communications, Roles and Punishments (plain and under the site's Application), and the site's Rules by
 * `<application identifier>.<rule identifier>`, and the products' Communications (`productCommunicationWords`).
 *
 * @example
 * <RuleList locale={locale} applicationIdentifier={ACCOUNT_APPLICATION.identifier} rules={rules} words={accountWords(locale)} />
 */
export function accountWords(locale: Locale): IdentifierWords {
  return {
    ...accountIdentifierWords(locale),
    ...accountIdentifierWords(locale, ACCOUNT_APPLICATION.identifier),
    ...Object.fromEntries(
      ACCOUNT_RULES.map((rule) => [`${ACCOUNT_APPLICATION.identifier}.${rule.identifier}`, rule.title[locale]]),
    ),
    ...productCommunicationWords(locale),
  };
}
