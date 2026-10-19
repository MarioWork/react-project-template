import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useFetcher } from 'react-router';
import { createFormData } from '@utils/formDataUtils';
import { HttpVerbsUtil, JSONResponseUtil } from '@app-types/utility';
import { getInitialValues, ItemFormValues, itemFormSchema, toPayload } from './itemFormUtils';

const NAME_ERROR_ID = 'item-name-error';

function AddItemForm() {
  const { register, handleSubmit, reset, formState } = useForm<ItemFormValues>({
    defaultValues: getInitialValues(),
    resolver: yupResolver(itemFormSchema),
  });

  const fetcher = useFetcher<JSONResponseUtil>();

  useEffect(() => {
    if (fetcher.data?.success) reset(getInitialValues());
  }, [fetcher.data]);

  const onSubmit = handleSubmit((values) =>
    fetcher.submit(createFormData({ item: toPayload(values) }), { method: HttpVerbsUtil.POST }),
  );

  const nameError = formState.errors.name?.message;
  const hasRequestFailed = fetcher.data?.success === false;
  const isSubmitting = fetcher.state === 'submitting';

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2">
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        className="rounded border border-gray-300 px-2 py-1"
        aria-invalid={nameError !== undefined}
        aria-describedby={nameError ? NAME_ERROR_ID : undefined}
        {...register('name')}
      />
      {nameError && (
        <p id={NAME_ERROR_ID} className="text-red-700">
          {nameError}
        </p>
      )}
      {hasRequestFailed && (
        <p role="alert" className="text-red-700">
          Something went wrong. Please try again.
        </p>
      )}
      <button type="submit" disabled={isSubmitting} className="self-start rounded bg-blue-700 px-3 py-1 text-white">
        Add item
      </button>
    </form>
  );
}

export default AddItemForm;
