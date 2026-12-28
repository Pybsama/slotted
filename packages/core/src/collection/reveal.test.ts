import { afterEach, describe, expect, it } from 'vitest';

import { revealWithin } from './reveal';

const box = (top: number, height: number) =>
  ({ top, bottom: top + height, height, left: 0, right: 0, width: 0, x: 0, y: top }) as DOMRect;

function popup() {
  const surface = document.createElement('div');
  const list = document.createElement('div');
  list.style.overflowY = 'auto';
  const option = document.createElement('div');
  list.append(option);
  surface.append(list);
  document.body.append(surface);
  Object.defineProperty(list, 'clientHeight', { value: 100 });
  list.getBoundingClientRect = () => box(200, 100);
  surface.getBoundingClientRect = () => box(190, 120);
  return { surface, list, option };
}

afterEach(() => document.body.replaceChildren());

describe('revealWithin', () => {
  it('scrolls the nearest scrolling box down by the least distance that shows the row', () => {
    const { surface, list, option } = popup();
    option.getBoundingClientRect = () => box(320, 30);
    revealWithin(option, surface);
    expect(list.scrollTop).toBe(50);
    expect(surface.scrollTop).toBe(0);
  });

  it('scrolls up to a row above the view, and leaves a row in view alone', () => {
    const { surface, list, option } = popup();
    list.scrollTop = 80;
    option.getBoundingClientRect = () => box(170, 30);
    revealWithin(option, surface);
    expect(list.scrollTop).toBe(50);
    option.getBoundingClientRect = () => box(230, 30);
    revealWithin(option, surface);
    expect(list.scrollTop).toBe(50);
  });

  it('keeps the box’s scroll padding clear', () => {
    const { surface, list, option } = popup();
    list.style.setProperty('scroll-padding-block-start', '24px');
    list.scrollTop = 80;
    option.getBoundingClientRect = () => box(210, 30);
    revealWithin(option, surface);
    expect(list.scrollTop).toBe(66);
  });

  it('scrolls the surface itself when nothing between scrolls', () => {
    const surface = document.createElement('div');
    const option = document.createElement('div');
    surface.append(option);
    document.body.append(surface);
    Object.defineProperty(surface, 'clientHeight', { value: 100 });
    surface.getBoundingClientRect = () => box(0, 100);
    option.getBoundingClientRect = () => box(130, 20);
    revealWithin(option, surface);
    expect(surface.scrollTop).toBe(50);
  });

  describe('in a bottom sheet, whose layer scrolls', () => {
    it.each([
      ['a row below the screen, by the distance that shows it', -100, 860, 90],
      ['a row above it', -100, -40, -40],
      ['a row a step below a sheet at rest, to the top of the screen', 60, 780, 60],
      ['no row in view', -100, 300, 0],
    ])('reveals %s', (_, panelTop, rowTop, scrolled) => {
      const { layer, option, surface } = sheet(panelTop);
      layer.scrollTop = 500;
      option.getBoundingClientRect = () => box(rowTop, 30);

      revealWithin(option, surface);

      expect(layer.scrollTop - 500).toBe(scrolled);
      expect(surface.scrollTop).toBe(0);
    });

    it('leaves a sheet on its way, or out of sight, alone', () => {
      const moving = sheet(0);
      moving.layer.setAttribute('data-sheet-moving', '');
      moving.option.getBoundingClientRect = () => box(860, 30);
      const hidden = sheet(800);
      hidden.option.getBoundingClientRect = () => box(1660, 30);

      revealWithin(moving.option, moving.surface);
      revealWithin(hidden.option, hidden.surface);

      expect(moving.layer.scrollTop).toBe(0);
      expect(hidden.layer.scrollTop).toBe(0);
    });
  });
});

/** A sheet on a screen of 800 pixels, its panel's top at `top`. */
function sheet(top: number) {
  const layer = document.createElement('div');
  layer.setAttribute('data-sheet', 'panel');
  const surface = document.createElement('div');
  surface.setAttribute('data-sheet-panel', '');
  const option = document.createElement('div');
  surface.append(option);
  layer.append(surface);
  document.body.append(layer);
  Object.defineProperty(layer, 'clientHeight', { value: 800 });
  layer.getBoundingClientRect = () => box(0, 800);
  surface.getBoundingClientRect = () => box(top, 1400);

  return { layer, option, surface };
}
