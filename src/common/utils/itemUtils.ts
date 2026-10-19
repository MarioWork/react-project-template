import { string } from 'yup';

export const ITEM_NAME_MAX_LENGTH = 100;

export const itemNameSchema = string()
  .trim()
  .required('app.formMandatoryField')
  .max(ITEM_NAME_MAX_LENGTH, 'app.maxLengthValidation100');
