import { render } from '@testing-library/react';
import type { CSSProperties, ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { Avatar } from '../avatar';
import { IconButton } from '../button';
import { contrast, pixel } from '../test/contrast';
import { DEFAULT_THEME_TONES } from '../test/default-theme-tones';
import { VisuallyHidden } from '../visually-hidden';
import { Badge, BadgeAnchor } from './index';

const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();

/**
 * The corner is the host's. A flex column stretches its items, and a frame
 * stretched past its host carries the badge to the corner of the column.
 */
describe('an anchored badge in a layout that stretches its items', () => {
  it.each(['column', 'row'] as const)('stays on the corner of its host in a %s', (direction) => {
    render(
      <div style={{ display: 'flex', flexDirection: direction, blockSize: 200, inlineSize: 300 }}>
        <BadgeAnchor placement="bottom-end">
          <span data-host="" style={{ blockSize: 40, inlineSize: 40 }} />
          <Badge count={3} />
        </BadgeAnchor>
      </div>,
    );

    const host = box('[data-host]');
    const badge = box('[data-ui="badge"][data-part="root"]');

    expect(badge.left + badge.width / 2).toBeCloseTo(host.right, 0);
    expect(badge.top + badge.height / 2).toBeCloseTo(host.bottom, 0);
  });
});

/**
 * The rules that place the badge matched its host too, since a Slotted host carries `data-part-root`:
 * under `overlap="circle"` an avatar stood 14% of its width off the frame.
 */
describe('a badge on the corner of a round host', () => {
  const HOSTS = {
    avatar: <Avatar name="Ana Lima" />,
    button: (
      <IconButton aria-label="Notifications">
        <svg />
      </IconButton>
    ),
  } as const;

  it.each(
    (['avatar', 'button'] as const).flatMap((host) =>
      (['top-end', 'top-start', 'bottom-end', 'bottom-start'] as const).flatMap((placement) =>
        (['ltr', 'rtl'] as const).map((dir) => ({ dir, host, placement })),
      ),
    ),
  )('leaves the $host in place at $placement in $dir', ({ dir, host, placement }) => {
    render(
      <div dir={dir}>
        <BadgeAnchor overlap="circle" placement={placement}>
          {HOSTS[host]}
          <Badge count={3} />
        </BadgeAnchor>
      </div>,
    );

    const frame = document.querySelector('[data-ui="badge"][data-part="anchor"]')!;
    const anchor = frame.getBoundingClientRect();
    const held = frame.firstElementChild!.getBoundingClientRect();
    const badge = frame.lastElementChild!.getBoundingClientRect();
    const atRight = placement.endsWith('end') === (dir === 'ltr');
    const atTop = placement.startsWith('top');
    const inset = 0.14;

    for (const side of ['top', 'right', 'bottom', 'left'] as const) {
      expect(Math.abs(held[side] - anchor[side])).toBeLessThanOrEqual(0.5);
    }

    expect(badge.left + badge.width / 2).toBeCloseTo(
      anchor.left + anchor.width * (atRight ? 1 - inset : inset),
      0,
    );
    expect(badge.top + badge.height / 2).toBeCloseTo(
      anchor.top + anchor.height * (atTop ? inset : 1 - inset),
      0,
    );
  });
});

/** The padding was wider than the minimum inline size left room for, so one figure drew an oval. */
describe('the shape of a count', () => {
  const DENSITIES = {
    comfortable: { lg: '15px', md: '14px', sm: '12px' },
    compact: { lg: '14px', md: '13px', sm: '12px' },
    dense: { lg: '13px', md: '11px', sm: '10px' },
  } as const;
  const CELLS = (['comfortable', 'compact', 'dense'] as const).flatMap((density) =>
    (['sm', 'md', 'lg'] as const).map((size) => ({ density, size })),
  );

  const scaled = (density: keyof typeof DENSITIES, badges: ReactNode) =>
    render(
      <div
        style={
          {
            '--slotted-control-font-size-lg': DENSITIES[density].lg,
            '--slotted-control-font-size-md': DENSITIES[density].md,
            '--slotted-control-font-size-sm': DENSITIES[density].sm,
          } as CSSProperties
        }
      >
        {badges}
      </div>,
    ).container.querySelectorAll('[data-ui="badge"]');

  it.each(CELLS)('is a circle at one figure, $size in $density', ({ density, size }) => {
    const badges = scaled(
      density,
      <>
        <Badge count={1} size={size} />
        <Badge count={8} size={size} />
        <Badge count={4} size={size}>
          <VisuallyHidden>unread messages</VisuallyHidden>
        </Badge>
        <Badge count={7} locale="ar-EG" size={size} />
      </>,
    );

    for (const badge of badges) {
      const { height, width } = badge.getBoundingClientRect();
      expect(Math.abs(width - height)).toBeLessThanOrEqual(0.5);
    }
  });

  it.each(CELLS)('keeps its padding past one figure, $size in $density', ({ density, size }) => {
    const padding = { lg: '12px', md: '8px', sm: '6px' }[size];
    const badges = scaled(
      density,
      <>
        <Badge count={12} size={size} />
        <Badge count={120} max={99} size={size} />
        <Badge size={size}>New</Badge>
        <Badge size={size}>8</Badge>
        <Badge count={8} size={size} start={<svg />} />
      </>,
    );

    for (const badge of badges) expect(getComputedStyle(badge).paddingInlineStart).toBe(padding);
  });
});

/** A badge taller than the line of a title pushed what is under it away. */
describe('an inline badge beside a title', () => {
  it.each(
    (['0.75rem', '1rem', '1.5rem'] as const).flatMap((fontSize) =>
      (['sm', 'md', 'lg'] as const).flatMap((size) =>
        (['pill', 'square', 'dot'] as const).map((shape) => ({ fontSize, shape, size })),
      ),
    ),
  )('keeps the line of a $fontSize title at $size, $shape', ({ fontSize, shape, size }) => {
    const { container } = render(
      <div style={{ fontSize, lineHeight: 1.4 }}>
        <div>
          Title{' '}
          <Badge inline shape={shape} size={size}>
            New
          </Badge>
        </div>
        <div>Title</div>
        <div style={{ alignItems: 'center', display: 'flex' }}>
          Title
          <Badge inline shape={shape} size={size}>
            New
          </Badge>
        </div>
      </div>,
    );
    const [line, plain, row] = [...container.firstElementChild!.children].map((element) =>
      element.getBoundingClientRect(),
    ) as [DOMRect, DOMRect, DOMRect];
    const [badge, inRow] = [...container.querySelectorAll('[data-ui="badge"]')].map((element) =>
      element.getBoundingClientRect(),
    ) as [DOMRect, DOMRect];

    expect(Math.abs(line.height - plain.height)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(row.height - plain.height)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(badge.top + badge.height / 2 - (line.top + line.height / 2))).toBeLessThan(1);
    expect(inRow.height).toBeLessThanOrEqual(plain.height + 0.5);
  });
});

/** The hue of a color in degrees, from its sRGB channels. */
function hue(color: string) {
  const [r, g, b] = pixel(color).map((value) => value / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const span = max - Math.min(r, g, b);
  if (span === 0) return 0;

  const sector =
    max === r ? (g - b) / span + 6 : max === g ? (b - r) / span + 2 : (r - g) / span + 4;

  return (sector * 60) % 360;
}

/**
 * A dot is a graphic, so WCAG 2.2 1.4.11 holds its boundary to 3:1 against the
 * surface. The rim used to be `--slotted-border-strong` on every dot: a grey
 * ring around a green or red disc. The rim is now the tone's `text` role, the
 * one tone color the theme holds to the text ratio on every surface (the
 * `solid` fill is not held to anything: `warning` measures 1.47:1 in `light`).
 * A neutral dot keeps the neutral rim.
 */
describe('a dot badge', () => {
  it.each(
    (['light', 'dark', 'high-contrast'] as const).flatMap((scheme) =>
      (['accent', 'secondary', 'info', 'success', 'warning', 'danger'] as const).flatMap((tone) =>
        (['solid', 'soft', 'outline'] as const).map((variant) => ({ scheme, tone, variant })),
      ),
    ),
  )('holds 3:1 in its own hue: $scheme $tone $variant', ({ scheme, tone, variant }) => {
    const tokens = DEFAULT_THEME_TONES[scheme];
    const { container } = render(
      <div style={{ ...tokens, background: 'var(--slotted-surface)' }}>
        <Badge shape="dot" tone={tone} variant={variant}>
          Online
        </Badge>
      </div>,
    );
    const surface = getComputedStyle(container.firstElementChild!).backgroundColor;
    const rim = getComputedStyle(container.querySelector('[data-ui="badge"]')!).borderTopColor;

    expect(contrast(rim, surface)).toBeGreaterThanOrEqual(3);

    if (tone === 'secondary') return;

    const own = hue(tokens[`--slotted-tone-${tone}-solid`]);
    const apart = Math.abs(hue(rim) - own);
    expect(Math.min(apart, 360 - apart)).toBeLessThan(20);
  });
});
