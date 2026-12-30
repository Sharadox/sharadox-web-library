"use client";
import { useBrowserCommunications } from "@sharadox/sharadox-design-web-library/browser-communication";
import { CommunicationMenu } from "@sharadox/sharadox-design-web-library/communication-menu";
import type { CommunicationMenuWords } from "@sharadox/sharadox-design-web-library/communication-menu/type";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { LAYOUT, LAYOUT_STORAGE_KEY } from "@sharadox/sharadox-web-library/content/layout";
import { systemCommunications } from "@sharadox/sharadox-web-library/content/system-communication";
import type { SiteCommunicationProperties } from "@sharadox/sharadox-web-library/component/site-communication/type";

/**
 * The header's Communications on sharadox.com, signed out: Sharadox's messages to every visitor
 * (`systemCommunications`), whether each is read or deleted kept in this browser alone (`useBrowserCommunications`).
 *
 * @example
 * <SiteCommunication locale="en" />
 */
export function SiteCommunication({ locale }: SiteCommunicationProperties) {
  const kept = useBrowserCommunications(LAYOUT_STORAGE_KEY.communication, systemCommunications(locale));
  const words = Object.fromEntries(
    Object.entries(LAYOUT.communications).map(([key, value]) => [key, translate(value, locale)]),
  ) as unknown as CommunicationMenuWords;
  return (
    <CommunicationMenu
      communications={kept.communications}
      words={words}
      locale={locale}
      onReadChange={kept.setRead}
      onDelete={kept.remove}
      onReadAll={kept.readAll}
      onUnreadAll={kept.unreadAll}
      onDeleteAll={kept.removeAll}
    />
  );
}
