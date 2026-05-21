import type { ArtsTableQuery } from '../types/ArtsDataTableTypes';

export const buildArtsTableSearchParams = (query: ArtsTableQuery) => {
  const searchParams = new URLSearchParams();

  searchParams.set('page', String(query.page));
  searchParams.set('limit', String(query.limit));

  if (query.sort?.field) {
    searchParams.set('sort', query.sort.direction === 'desc' ? `-${query.sort.field}` : query.sort.field);
  }

  Object.entries(query.filters).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach(item => {
        if (item !== '') {
          searchParams.append(`filters[${key}][]`, String(item));
        }
      });
      return;
    }

    if (typeof value === 'object') {
      if (value.from) {
        searchParams.set(`filters[${key}][from]`, value.from);
      }
      if (value.to) {
        searchParams.set(`filters[${key}][to]`, value.to);
      }
      return;
    }

    searchParams.set(`filters[${key}]`, String(value));
  });

  return searchParams;
};
