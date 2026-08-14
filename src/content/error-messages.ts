import type { Locale } from "@/i18n/config";

/**
 * Strings for the client-side error boundaries.
 *
 * These deliberately live *outside* `@/i18n/dictionaries` rather than
 * alongside every other string, for two reasons that both matter here:
 *
 *  1. The boundaries are Client Components. `next/root-params` throws there
 *     and `getDictionary()` is server-only, so the dictionary cannot be
 *     resolved at render time. Importing the JSON statically instead would
 *     ship all three locales' full message files to every page in the app.
 *  2. An error boundary must not depend on the layer it is reporting on. If a
 *     dictionary import is what failed, a boundary that needs a dictionary to
 *     render has nothing to show.
 *
 * The trade is that this file is the single home for these particular strings
 * — they are not duplicated in the JSON dictionaries. Keep it that way.
 */
export const errorMessages: Record<
  Locale,
  {
    code: string;
    title: string;
    body: string;
    retry: string;
    home: string;
    digest: string;
  }
> = {
  ar: {
    code: "خطأ",
    title: "توقّف شيء ما عن العمل",
    body: "حدث خلل غير متوقّع من جهتنا، لا من جهتك. حاول مرة أخرى، وإن تكرّر الأمر تواصل معنا مباشرة.",
    retry: "أعد المحاولة",
    home: "العودة إلى الرئيسية",
    digest: "معرّف العطل",
  },
  fr: {
    code: "Erreur",
    title: "Quelque chose s'est interrompu",
    body: "Une anomalie inattendue s'est produite de notre côté, pas du vôtre. Réessayez, et si cela persiste, contactez-nous directement.",
    retry: "Réessayer",
    home: "Retour à l'accueil",
    digest: "Identifiant de l'incident",
  },
  en: {
    code: "Error",
    title: "Something stopped working",
    body: "An unexpected fault occurred on our side, not yours. Try again — and if it keeps happening, contact us directly.",
    retry: "Try again",
    home: "Back to homepage",
    digest: "Fault reference",
  },
};
