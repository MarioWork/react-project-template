import { ItemApiModel } from '@app-types/models';
import {
  HttpVerbsUtil,
  JSONResponseUtil,
  PaginationUtil,
  ResponseWithPaginationUtil,
  SortingDirectionUtil,
} from '@app-types/utility';
import { buildCleanParams } from '@utils/formatRequestFields';
import axios, { axiosActions } from '../../request';
import { CreateItem } from './itemService.type';

const BASE_ITEMS_URL = '/items';

export default {
  getItems: async (
    fields: {
      pagination: PaginationUtil;
      direction?: SortingDirectionUtil;
      sortingField?: ItemApiSortingFields;
    } & SearchFields,
  ): Promise<ResponseWithPaginationUtil<ItemApiModel>> => {
    const response = await axios.get<ResponseWithPaginationUtil<ItemApiModel>>(BASE_ITEMS_URL, {
      params: buildCleanParams(fields),
    });
    return response.data;
  },

  addItem: async (fields: CreateItem): Promise<JSONResponseUtil<ItemApiModel>> =>
    axiosActions<ItemApiModel>({ url: BASE_ITEMS_URL, method: HttpVerbsUtil.POST, data: fields }),
};

export enum ItemApiSortingFields {
  NAME = 'NAME',
  CREATION_DATE = 'CREATION_DATE',
}

export enum ItemApiSearchFields {
  NAME = 'name',
}

type SearchFields = { [key in ItemApiSearchFields]?: string };

export const DEFAULT_ITEM_SORT_FIELD = ItemApiSortingFields.CREATION_DATE;
export const DEFAULT_ITEM_SORT_DIRECTION = SortingDirectionUtil.DESC;
