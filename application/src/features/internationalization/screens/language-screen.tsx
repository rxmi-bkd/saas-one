import { useTranslation } from "react-i18next";

import { BackButton } from "@/components/back-button";
import { CreamLayout } from "@/components/cream-layout";
import { CheckIcon } from "@/components/icons/check-icon";
import { ListCard } from "@/components/list-card";
import { ListRow } from "@/components/list-row";
import { ScreenTitles } from "@/components/screen-titles";
import { useLanguageStore } from "@/features/internationalization/language-store";
import { LANGUAGE_NAMES, type Language, SUPPORTED_LANGUAGES } from "@/features/internationalization/languages";
import { palette } from "@/theme";

const CHECK_SIZE = 20;

type LanguageRowProps = {
  language: Language;
  picked: boolean;
  onPick: (language: Language) => void;
};

function LanguageRow({ language, picked, onPick }: LanguageRowProps) {
  const name = LANGUAGE_NAMES[language];
  const accessibilityState = { checked: picked };
  const check = picked ? <CheckIcon size={CHECK_SIZE} color={palette.forest600} /> : null;

  return (
    <ListRow
      label={name}
      trailing={check}
      accessibilityRole="radio"
      accessibilityState={accessibilityState}
      onPress={() => onPick(language)}
    />
  );
}

export function LanguageScreen() {
  const { t } = useTranslation();
  const current = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  const header = <BackButton surface="light" />;

  return (
    <CreamLayout header={header} align="top">
      <ScreenTitles title={t("language.title")} />

      <ListCard accessibilityRole="radiogroup">
        {SUPPORTED_LANGUAGES.map((language) => (
          <LanguageRow
            key={language}
            language={language}
            picked={language === current}
            onPick={(picked) => void setLanguage(picked)}
          />
        ))}
      </ListCard>
    </CreamLayout>
  );
}
