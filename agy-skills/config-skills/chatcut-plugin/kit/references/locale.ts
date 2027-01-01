import type { AppLocale } from "@chatcut/i18n";
import type {
  LocaleDictOf,
  LocaleNamespaceMap,
  Translate,
  TranslateNS,
} from "@deepseek-ai/dsh-client-ui-slots/client";
export type {
  Translate,
  TranslateNS,
} from "@deepseek-ai/dsh-client-ui-slots/client";
export type LocaleDict = Readonly<Record<string, string>>;
export type LocaleSnapshot = Readonly<{
  active: AppLocale;
  locales: readonly Readonly<{ id: AppLocale; label: string }>[];
  revision: number;
}>;
type Catalog<D> = Readonly<
  Record<"en" | "zh", D> & Partial<Record<AppLocale, D>>
>;
/** Read the application's language; registrations affect only plugin dictionaries. */
export interface Locale {
  getSnapshot(): LocaleSnapshot;
  subscribe(listener: () => void): () => void;
  register<N extends Extract<keyof LocaleNamespaceMap, string>>(
    namespace: N,
    dictionaries: Catalog<LocaleDictOf<N>>,
  ): () => void;
  register(namespace: string, dictionaries: Catalog<LocaleDict>): () => void;
  bind<N extends Extract<keyof LocaleNamespaceMap, string>>(
    namespace: N,
  ): TranslateNS<N>;
  bind(namespace: string): Translate;
}
