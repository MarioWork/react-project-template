import { DEFAULT_PAGINATION, SortingDirectionUtil } from '@app-types/utility';
import { buildCleanParams } from './formatRequestFields';

it('maps pagination onto the page and size query params', () => {
  const params = buildCleanParams({ pagination: { page: '3', size: '25' } });

  expect(params).toEqual({ page: '3', size: '25' });
});

it('maps sortingField and direction onto their query param names', () => {
  const params = buildCleanParams({
    pagination: DEFAULT_PAGINATION,
    sortingField: 'COUNTRY_CODE',
    direction: SortingDirectionUtil.DESC,
  });

  expect(params).toEqual({
    page: '1',
    size: '10',
    sorting_fields: 'COUNTRY_CODE',
    direction: SortingDirectionUtil.DESC,
  });
});

it('does not leak the sortingField key itself into the params', () => {
  const params = buildCleanParams({ pagination: DEFAULT_PAGINATION, sortingField: 'TITLE' });

  expect(params).not.toHaveProperty('sortingField');
  expect(params.sorting_fields).toBe('TITLE');
});

it('passes search fields through under their own names', () => {
  const params = buildCleanParams({
    pagination: DEFAULT_PAGINATION,
    country_code: 'PT',
    postal_operator_code: 'CTT',
  });

  expect(params.country_code).toBe('PT');
  expect(params.postal_operator_code).toBe('CTT');
});

it('strips undefined, null and empty-string values', () => {
  const params = buildCleanParams({
    pagination: DEFAULT_PAGINATION,
    country_code: undefined,
    postal_operator_code: null,
    postal_operator_name: '',
    having_roles: 'ADMIN',
  });

  expect(params).not.toHaveProperty('country_code');
  expect(params).not.toHaveProperty('postal_operator_code');
  expect(params).not.toHaveProperty('postal_operator_name');
  expect(params.having_roles).toBe('ADMIN');
});

it('omits sorting and pagination params when they are not provided', () => {
  const params = buildCleanParams({ pagination: undefined, country_code: 'PT' });

  expect(params).toEqual({ country_code: 'PT' });
});
