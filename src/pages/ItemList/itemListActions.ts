import { ActionFunctionArgs } from 'react-router';
import { ValidationError } from 'yup';
import { clientErrorResponse } from '@api/clientError';
import itemService from '@services/itemService/itemService';
import { CreateItem, CreateItemSchema } from '@services/itemService/itemService.type';
import { parseFormData } from '@utils/formDataUtils';
import type { ItemApiModel } from '@app-types/models';
import type { JSONResponseUtil } from '@app-types/utility';

type CreateItemFormData = { item: CreateItem };

export const createItemAction = async ({ request }: ActionFunctionArgs): Promise<JSONResponseUtil<ItemApiModel>> => {
  const { item } = parseFormData<CreateItemFormData>(await request.formData());

  try {
    const validItem = await CreateItemSchema.validate(item);

    return await itemService.addItem(validItem);
  } catch (error) {
    if (error instanceof ValidationError) return clientErrorResponse(error.message);

    throw error;
  }
};
