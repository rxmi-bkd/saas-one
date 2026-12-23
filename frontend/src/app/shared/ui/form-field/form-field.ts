import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FieldTree, FormField as FormFieldDirective } from '@angular/forms/signals';

/** A labelled input, for a green surface. */
@Component({
  selector: 'app-form-field',
  imports: [FormFieldDirective],
  templateUrl: './form-field.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormField {
  readonly field = input.required<FieldTree<string>>();
  readonly label = input.required<string>();
  readonly type = input<'text' | 'email' | 'password'>('text');

  protected readonly showErrors = computed(() => this.field()().touched() && this.field()().errors().length > 0);
}
