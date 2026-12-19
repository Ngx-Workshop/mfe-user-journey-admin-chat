import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ExampleMongodbDocListComponent } from './features/example-documents/pages/catalog/example-mongodb-doc-list.component';

@Component({
  selector: 'mfe-user-journey-admin-chat',
  host: { class: 'ngx-design-system' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExampleMongodbDocListComponent],
  template: `<ngx-example-mongodb-doc-list />`,
  styles: [`
    :host {
      display: block;
      color: var(--ngx-color-text);
      background: var(--ngx-color-canvas);
      font-family: var(--ngx-font-body);
    }
  `],
})
export class App {}
export default App;
