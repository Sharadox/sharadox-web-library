"use client";
import { classNames } from "@sharadox/web-library/class-name";
import { useStyle } from "@sharadox/style-web-library/use-style";
import { translate } from "@sharadox/internationalization-web-library/translate";
import { CORNER } from "@sharadox/sharadox-web-library/content/style";
import switchStyles from "@sharadox/sharadox-web-library/component/style-switch/index.module.scss";
import type { CornerSwitchProperties } from "@sharadox/sharadox-web-library/component/corner-switch/type";

const ICON: Record<string, React.ReactNode> = {
  square: <rect x="2.5" y="2.5" width="11" height="11" />,
  rounded: <rect x="2.5" y="2.5" width="11" height="11" rx="3.5" />,
  circle: <circle cx="8" cy="8" r="5.5" />,
};

/**
 * Picks the corner style (square, rounded, circle), drawn like the color `StyleSwitch` beside it. Shows only when the
 * configuration has a "corner" group (`CORNER_STYLES`).
 *
 * @example
 * <CornerSwitch locale="en" configuration={CORNER_STYLES} />
 */
export function CornerSwitch({ locale, configuration, className }: CornerSwitchProperties) {
  const corners = configuration.groups.some((group) => group.name === "corner");
  return corners ? <CornerChoice locale={locale} configuration={configuration} className={className} /> : null;
}

function CornerChoice({ locale, configuration, className }: CornerSwitchProperties) {
  const { choice, choices, choose } = useStyle(configuration, "corner");
  return (
    <div
      className={classNames(switchStyles.switch, className)}
      role="radiogroup"
      aria-label={translate(CORNER.label, locale)}
    >
      {choices.map((item) => {
        const label = translate(CORNER.names[item.name]!, locale);
        return (
          <button
            key={item.name}
            type="button"
            role="radio"
            aria-checked={choice === item.name}
            aria-label={label}
            title={label}
            onClick={() => choose(item.name)}
          >
            <svg viewBox="0 0 16 16" className={switchStyles.icon} aria-hidden>
              {ICON[item.name]}
            </svg>
          </button>
        );
      })}
    </div>
  );
}
