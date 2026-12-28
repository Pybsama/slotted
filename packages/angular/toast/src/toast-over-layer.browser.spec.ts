import { Component, inject, input, signal, TemplateRef, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SlDrawer, SlDrawerBody } from '@slotted/angular/drawer';
import type { DrawerChangeRequest } from '@slotted/angular/drawer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';

import { SlToastRegion } from './toast';
import { SlToastService } from './toast-defaults';
import type { ToastAttach } from './toast-defaults';

@Component({
  standalone: true,
  imports: [SlDrawer, SlDrawerBody, SlToastRegion],
  template: `<ng-template #actions>
      <button type="button" (click)="undone.set(undone() + 1)">Undo</button>
    </ng-template>
    <sl-toast-region placement="top" [attach]="attach()" />
    <main><button type="button" id="page">Page</button></main>
    <sl-drawer
      aria-label="Filters"
      side="bottom"
      size="content"
      [(open)]="open"
      (openChangeRequest)="requests.push($event)"
    >
      <div slDrawerBody><button type="button" id="inside">Archive</button></div>
    </sl-drawer>`,
})
class Host {
  readonly attach = input<ToastAttach>('portal');
  readonly open = signal(false);
  readonly undone = signal(0);
  readonly requests: DrawerChangeRequest[] = [];
  readonly actions = viewChild.required<TemplateRef<unknown>>('actions');
  readonly toasts = inject(SlToastService);
}

/** #286: the twin of `toast-over-layer.browser.test.tsx` of `@slotted/react`. */
describe.each<[ToastAttach, 'before' | 'after']>([
  ['portal', 'before'],
  ['portal', 'after'],
  ['viewport', 'before'],
  ['viewport', 'after'],
])('a toast attached to the %s, shown %s a modal drawer opens', (attach, order) => {
  let fixture: ComponentFixture<Host>;

  afterEach(() => {
    fixture.componentInstance.toasts.clear();
    TestBed.resetTestingModule();
  });

  it('runs its action on a press, closes nothing, and gives the focus to the drawer', async () => {
    fixture = await openWithToast(attach, order);
    const { requests, undone } = fixture.componentInstance;
    const action = message()!.querySelector<HTMLElement>('[data-part="actions"] button')!;

    await userEvent.click(action);
    await frames(2);
    expect(undone()).toBe(1);
    expect(document.activeElement).toBe(action);

    await userEvent.click(message()!.querySelector('[data-part="close"]')!);
    await gone(fixture);

    expect(drawer().contains(document.activeElement)).toBe(true);
    expect(requests).toEqual([]);
  });

  it('is reached by F6, and Escape in it closes the message alone', async () => {
    fixture = await openWithToast(attach, order);
    const inside = document.getElementById('inside')!;
    inside.focus();

    await userEvent.keyboard('{F6}');
    const reached = document.activeElement === message();
    await userEvent.keyboard('{Escape}');
    await gone(fixture);

    expect(reached).toBe(true);
    expect(document.activeElement).toBe(inside);
    expect(fixture.componentInstance.requests).toEqual([]);
  });

  it('is announced, and the rest of the page stays inert', async () => {
    fixture = await openWithToast(attach, order);
    const regions = [...document.querySelectorAll('[data-slotted-live-announcer] [aria-live]')];

    expect(regions.length).toBeGreaterThan(0);
    expect(regions.every((region) => region.closest('[inert]') === null)).toBe(true);
    /* WebKit takes everything outside such a node out of the accessibility tree. */
    expect(document.querySelector('[aria-modal="true"]')).toBeNull();
    expect(document.getElementById('page')!.closest('[inert]')).not.toBeNull();
  });
});

async function openWithToast(attach: ToastAttach, order: 'before' | 'after') {
  const fixture = TestBed.createComponent(Host);
  const { actions, open, toasts } = fixture.componentInstance;
  fixture.componentRef.setInput('attach', attach);
  fixture.detectChanges();
  const show = async () => {
    toasts.show({ title: 'Archived', duration: 0, actions: actions() as never });
    await render(fixture);
  };

  if (order === 'before') await show();
  open.set(true);
  await render(fixture);
  if (order === 'after') await show();

  return fixture;
}

/** Drawn, and past the entries of the drawer and of the message. */
async function render(fixture: ComponentFixture<Host>) {
  fixture.detectChanges();
  TestBed.tick();
  await frames(40);
}

async function gone(fixture: ComponentFixture<Host>) {
  await vi.waitFor(() => {
    fixture.detectChanges();
    expect(message()).toBeNull();
  });
  await frames(1);
}

function message() {
  return document.querySelector<HTMLElement>('[data-ui="toast"] [data-part="item"]');
}

function drawer() {
  return document.querySelector<HTMLElement>('[data-ui="drawer"] [role="dialog"]')!;
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1) {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }
}
