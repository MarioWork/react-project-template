import { ApiUrlParamsUtil, PaginationUtil, SortingDirectionUtil } from '@app-types/utility';

type ListRequestFields = Partial<{
  pagination: PaginationUtil;
  direction?: SortingDirectionUtil;
  sortingField?: string;
}>;

const buildCleanObjectWithoutEmptyValues = <T extends object>(source: T): Partial<T> => {
  if (Array.isArray(source)) {
    return source.map(buildCleanObjectWithoutEmptyValues) as unknown as Partial<T>;
  }

  return Object.fromEntries(
    Object.entries(source).filter(([, value]) => value !== undefined && value !== null && value !== ''),
  ) as Partial<T>;
};

export const buildCleanParams = <T extends ListRequestFields>(params: T) => {
  const cleanParams = buildCleanObjectWithoutEmptyValues(params);

  const { pagination, sortingField, direction, ...searchFields } = cleanParams;

  const result: Record<string, unknown> = { ...searchFields };

  if (pagination) {
    result[ApiUrlParamsUtil.page] = pagination.page;
    result[ApiUrlParamsUtil.pageSize] = pagination.size;
  }

  if (sortingField) {
    result[ApiUrlParamsUtil.sorting_fields] = sortingField;
  }

  if (direction) {
    result[ApiUrlParamsUtil.sortingDirection] = direction;
  }

  return result;
};
