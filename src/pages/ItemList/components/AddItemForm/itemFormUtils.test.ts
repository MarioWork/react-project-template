import { getInitialValues, itemFormSchema, toPayload } from './itemFormUtils';

it('starts with an empty name', () => {
  expect(getInitialValues()).toEqual({ name: '' });
});

it('rejects an empty name with the mandatory field message id', async () => {
  await expect(itemFormSchema.validate({ name: '  ' })).rejects.toThrow('app.formMandatoryField');
});

it('rejects a name longer than 100 characters', async () => {
  await expect(itemFormSchema.validate({ name: 'a'.repeat(101) })).rejects.toThrow('app.maxLengthValidation100');
});

it('maps the form values to the API payload', () => {
  expect(toPayload({ name: 'Stapler' })).toEqual({ name: 'Stapler' });
});
