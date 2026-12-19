import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { App } from '../../src/app/app';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { exampleDocument } from '../fixtures/example-document';

describe('Seed example journey', () => {
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: MAT_DIALOG_DEFAULT_OPTIONS,
          useValue: { backdropClass: 'blur-backdrop' },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  it('renders the actual example title, typed cards and local search', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    http.expectOne('/api/example-crud').flush([exampleDocument]);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain(
      'Example MongoDB Docs'
    );
    expect(
      element.querySelectorAll('ngx-example-mongodb-doc').length
    ).toBe(1);
    const inlineStatus = element.querySelector('ngx-inline-status')!;
    expect(inlineStatus.textContent).toContain(exampleDocument.archived ? 'Archived' : 'Active');
    expect(inlineStatus.querySelector('[tabindex],button,a')).toBeNull();
    expect(inlineStatus.querySelector('[aria-live]')).toBeNull();
    const search = element.querySelector('input')!;
    search.value = 'No match';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(element.textContent).toContain('No matching documents');
  });
  it('renders loading, recoverable error and an honest empty state', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('mat-progress-bar')
    ).toBeTruthy();
    http
      .expectOne('/api/example-crud')
      .flush({}, { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('[role="alert"]')
    ).toBeTruthy();
    const button = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll(
        'button'
      )
    ).find((item) => item.textContent?.includes('Retry loading'))!;
    button.click();
    http.expectOne('/api/example-crud').flush([]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain(
      'No documents yet'
    );
  });

  it('repairs scoped dialog role and focus under partial host defaults after programmatic New/Cancel', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    http.expectOne('/api/example-crud').flush([]);
    fixture.detectChanges();
    const trigger = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button[ngxButton]')!;
    expect(trigger.disabled).toBeFalse();
    trigger.focus();
    trigger.click();
    const ref = TestBed.inject(MatDialog).openDialogs[0];
    await firstValueFrom(ref.afterOpened());
    const panel = document.querySelector<HTMLElement>('.cdk-overlay-pane.ngx-design-system-overlay')!;
    expect(panel.classList.contains('ngx-design-system')).toBeTrue();
    expect(panel.querySelector('mat-dialog-container')?.getAttribute('role')).toBe('dialog');
    expect(document.querySelector('.ngx-design-system-backdrop')).not.toBeNull();
    const input = panel.querySelector('input')!;
    await new Promise<void>((resolve, reject) => {
      const onFocus = () => {
        if (document.activeElement !== input) return;
        clearTimeout(timeout);
        document.removeEventListener('focusin', onFocus);
        resolve();
      };
      const timeout = setTimeout(() => {
        document.removeEventListener('focusin', onFocus);
        reject(new Error('Dialog did not focus its first input'));
      }, 500);
      document.addEventListener('focusin', onFocus);
      onFocus();
    });
    expect(document.activeElement).toBe(input);
    const cancel = panel.querySelector<HTMLButtonElement>('button[type="button"][ngxButton]')!;
    expect(cancel.textContent).toContain('Cancel');
    const closed = firstValueFrom(ref.afterClosed());
    cancel.click();
    await closed;
    expect(document.querySelector('.cdk-overlay-pane.ngx-design-system-overlay')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
