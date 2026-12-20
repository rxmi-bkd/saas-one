import { type Control, type FieldPathByValue, type FieldValues, useController } from "react-hook-form";

import { TextInput, type TextInputProps } from "@/shared/components/text-input";

type FormTextInputProps<TForm extends FieldValues> = Omit<
  TextInputProps,
  "value" | "onChangeText" | "onBlur" | "error"
> & {
  control: Control<TForm>;
  name: FieldPathByValue<TForm, string>;
};

// A TextInput bound to a form field. Its error only shows once the field has been touched.
export function FormTextInput<TForm extends FieldValues>({ control, name, ...props }: FormTextInputProps<TForm>) {
  const { field, fieldState } = useController({ control, name });
  const error = fieldState.isTouched ? fieldState.error?.message : undefined;

  return <TextInput {...props} value={field.value} onChangeText={field.onChange} onBlur={field.onBlur} error={error} />;
}
