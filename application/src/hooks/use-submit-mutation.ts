import { type UseMutationOptions, useMutation } from "@tanstack/react-query";
import { useRef } from "react";

type SubmitMutationOptions<TData, TVariables> = Pick<
  UseMutationOptions<TData, Error, TVariables>,
  "mutationFn" | "onSuccess"
>;

// The mutation behind a form: however often its button is tapped, it sends one request.
// `isPending` is not enough to block a second tap, because React Query publishes it a moment later. The form opens
// again only after a failure: a success ends it, and a tap made before the screen shows it must not send it again.
export function useSubmitMutation<TData, TVariables>(options: SubmitMutationOptions<TData, TVariables>) {
  const isSubmitted = useRef(false);

  const mutation = useMutation({
    ...options,
    onError: () => {
      isSubmitted.current = false;
    },
  });

  function submit(variables: TVariables) {
    if (isSubmitted.current) return;
    isSubmitted.current = true;
    mutation.mutate(variables);
  }

  return { ...mutation, mutate: submit };
}
