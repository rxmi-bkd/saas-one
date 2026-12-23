import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useMemo } from "react";
import { type DefaultValues, type FieldValues, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { z } from "zod";

// The messages are translated, so the schema is built for a given language.
export function useZodForm<TForm extends FieldValues>(
  createSchema: (t: TFunction) => z.ZodType<TForm, TForm>,
  defaultValues: DefaultValues<TForm>,
) {
  const { t } = useTranslation();
  const schema = useMemo(() => createSchema(t), [createSchema, t]);
  const resolver = zodResolver(schema);
  const formOptions = { mode: "onChange", defaultValues, resolver } as const;
  return useForm<TForm>(formOptions);
}
