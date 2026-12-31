"use client";
import { AnnouncementBar } from "@sharadox/sharadox-design-web-library/announcement-bar";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { siteAnnouncements } from "@sharadox/sharadox-web-library/content/announcement";
import { LAYOUT, LAYOUT_STORAGE_KEY } from "@sharadox/sharadox-web-library/content/layout";
import type { SiteAnnouncementProperties } from "@sharadox/sharadox-web-library/component/site-announcement/type";

/**
 * sharadox.com's announcements over the header's row (`siteAnnouncements`), one at a time; each one closed is
 * remembered in this browser (`announcement-closed`).
 *
 * @example
 * <ApplicationHeader announcement={<SiteAnnouncement locale="en" />} … />
 */
export function SiteAnnouncement({ locale }: SiteAnnouncementProperties) {
  return (
    <AnnouncementBar
      announcements={siteAnnouncements(locale)}
      label={translate(LAYOUT.announcement.label, locale)}
      closeLabel={translate(LAYOUT.announcement.close, locale)}
      storageKey={LAYOUT_STORAGE_KEY.announcement}
    />
  );
}
