import { computed, inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Language } from '../../core/model/language.model';
import { LanguageService } from '../../core/service/language.service';

const LANGUAGE_QUERY_PARAM = 'lang';

/**
 * The language to show a legal document in: the one the address asks for, or else the current language of the Web
 * Client. It applies to the document alone, so reading it never changes the language of the other pages.
 */
export function injectRequestedLanguage(): Signal<Language> {
  const route = inject(ActivatedRoute);
  const languageService = inject(LanguageService);
  const queryParamMap = toSignal(route.queryParamMap);

  return computed(() => {
    const requested = queryParamMap()?.get(LANGUAGE_QUERY_PARAM) ?? null;
    return languageService.resolveLanguage(requested);
  });
}
