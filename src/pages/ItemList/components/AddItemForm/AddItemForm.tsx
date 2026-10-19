import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useIntl } from 'react-intl';
import { useFetcher } from '@hooks/useFetcher';
import { useFormatError } from '@hooks/useFormatError';
import { createFormData } from '@utils/formDataUtils';
import { HttpVerbsUtil, JSONResponseUtil } from '@app-types/utility';
import { getInitialValues, ItemFormValues, itemFormSchema, toPayload } from './itemFormUtils';

const NAME_ERROR_ID = 'item-name-error';

function AddItemForm() {
  const intl = useIntl();
  const formatError = useFormatError();

  const { register, handleSubmit, reset, formState } = useForm<ItemFormValues>({
    defaultValues: getInitialValues(),
    resolver: yupResolver(itemFormSchema),
  });

  const fetcher = useFetcher<JSONResponseUtil>({
    onSubmit: (data) => {
      if (data.success) reset(getInitialValues());
    },
  });

  const onSubmit = handleSubmit((values) =>
    fetcher.submit(createFormData({ item: toPayload(values) }), { method: HttpVerbsUtil.POST }),
  );

  const nameError = formState.errors.name?.message;
  const requestError = fetcher.data && !fetcher.data.success ? fetcher.data.error : undefined;
  const isSubmitting = fetcher.state === 'submitting';

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2">
      <label htmlFor="item-name">{intl.formatMessage({ id: 'items.name' })}</label>
      <input
        id="item-name"
        className="rounded border border-gray-300 px-2 py-1"
        aria-invalid={nameError !== undefined}
        aria-describedby={nameError ? NAME_ERROR_ID : undefined}
        {...register('name')}
      />
      {nameError && (
        <p id={NAME_ERROR_ID} className="text-red-700">
          {formatError(nameError)}
        </p>
      )}
      {requestError && (
        <p role="alert" className="text-red-700">
          {requestError.message ?? intl.formatMessage({ id: 'app.requestFailed' })}
        </p>
      )}
      <button type="submit" disabled={isSubmitting} className="self-start rounded bg-blue-700 px-3 py-1 text-white">
        {intl.formatMessage({ id: 'items.add' })}
      </button>
    </form>
  );
}

export default AddItemForm;
