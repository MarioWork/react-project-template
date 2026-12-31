import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useFetcher } from 'react-router';
import { Alert, AlertDescription } from '@components/ui/alert';
import { Button } from '@components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@components/ui/field';
import { Input } from '@components/ui/input';
import { createFormData } from '@utils/formDataUtils';
import { HttpVerbsUtil, type JSONResponseUtil } from '@app-types/utility';
import { getInitialValues, itemFormSchema, toPayload, type ItemFormValues } from './itemFormUtils';

const NAME_ERROR_ID = 'item-name-error';

function AddItemForm() {
  // react-hook-form drives uncontrolled inputs through the `ref` callback `register()` returns on every render.
  // The React Compiler would memoize that spread, so `reset()` could never reach the DOM again.
  'use no memo';

  const { register, handleSubmit, reset, formState } = useForm<ItemFormValues>({
    defaultValues: getInitialValues(),
    resolver: yupResolver(itemFormSchema),
  });

  const fetcher = useFetcher<JSONResponseUtil>();

  // The router owns the submission, so the form only learns the outcome through fetcher.data.
  useEffect(() => {
    if (fetcher.data?.success) reset(getInitialValues());
  }, [fetcher.data, reset]);

  const onSubmit = handleSubmit((values) =>
    fetcher.submit(createFormData({ item: toPayload(values) }), { method: HttpVerbsUtil.POST }),
  );

  const nameError = formState.errors.name?.message;
  const hasNameError = nameError !== undefined;
  const hasRequestFailed = fetcher.data?.success === false;
  const isSubmitting = fetcher.state === 'submitting';

  return (
    <form onSubmit={(event) => void onSubmit(event)} noValidate>
      <FieldGroup>
        <Field data-invalid={hasNameError}>
          <FieldLabel htmlFor="item-name">Name</FieldLabel>
          <Input
            id="item-name"
            aria-invalid={hasNameError}
            aria-describedby={hasNameError ? NAME_ERROR_ID : undefined}
            {...register('name')}
          />
          {hasNameError && <FieldError id={NAME_ERROR_ID}>{nameError}</FieldError>}
        </Field>
        {hasRequestFailed && (
          <Alert variant="destructive">
            <AlertDescription>Something went wrong. Please try again.</AlertDescription>
          </Alert>
        )}
        <Button type="submit" disabled={isSubmitting} className="self-start">
          Add item
        </Button>
      </FieldGroup>
    </form>
  );
}

export default AddItemForm;
