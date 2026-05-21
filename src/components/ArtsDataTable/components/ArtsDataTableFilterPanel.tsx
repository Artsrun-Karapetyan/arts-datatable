import ClearIcon from '@mui/icons-material/Clear';
import DeleteIcon from '@mui/icons-material/Delete';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import SearchIcon from '@mui/icons-material/Search';
import { Autocomplete, Box, Button, IconButton, InputAdornment, Stack, TextField, type SxProps, type Theme } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import 'dayjs/locale/hy-am';
import { useEffect, useMemo, useState } from 'react';
import type { ArtsApiFilter, ArtsApiFilterOption, ArtsTableFilterValue, ArtsTableQuery } from '../../../types/ArtsDataTableTypes';

type ArtsDataTableFilterPanelProps = {
  filters: ArtsApiFilter[];
  query: ArtsTableQuery;
  filterDebounceMs: number;
  filterMode?: 'immediate' | 'submit';
  onQueryChange: (query: ArtsTableQuery) => void;
};

const normalizeFilterValues = (filters: ArtsApiFilter[], queryFilters: ArtsTableQuery['filters']) =>
  filters.reduce<ArtsTableQuery['filters']>((values, filter) => {
    const currentValue = queryFilters[filter.slug];

    if (filter.type === 'multi_select') {
      values[filter.slug] = Array.isArray(currentValue) ? currentValue : [];
      return values;
    }

    if (filter.type === 'date_range') {
      values[filter.slug] =
        typeof currentValue === 'object' && currentValue !== null && !Array.isArray(currentValue) ? currentValue : { from: '', to: '' };
      return values;
    }

    values[filter.slug] = currentValue ?? '';
    return values;
  }, {});

const isFilterValueEmpty = (value: ArtsTableFilterValue) => {
  if (value === null || value === undefined || value === '') {
    return true;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (typeof value === 'object') {
    return !value.from && !value.to;
  }

  return false;
};

const areFiltersEqual = (left: ArtsTableQuery['filters'], right: ArtsTableQuery['filters']) => JSON.stringify(left) === JSON.stringify(right);

export const ArtsDataTableFilterPanel = ({
  filters,
  query,
  filterDebounceMs,
  filterMode = 'immediate',
  onQueryChange
}: ArtsDataTableFilterPanelProps) => {
  const [localFilters, setLocalFilters] = useState<ArtsTableQuery['filters']>(() => normalizeFilterValues(filters, query.filters));
  const textFilterSlugs = useMemo(() => filters.filter(filter => filter.type === 'text').map(filter => filter.slug), [filters]);

  useEffect(() => {
    const nextValues = normalizeFilterValues(filters, query.filters);
    setLocalFilters(current => (areFiltersEqual(current, nextValues) ? current : nextValues));
  }, [filters, query.filters]);

  useEffect(() => {
    if (filterMode === 'submit') {
      return;
    }

    const nextTextFilters = textFilterSlugs.reduce<ArtsTableQuery['filters']>((values, slug) => {
      values[slug] = localFilters[slug];
      return values;
    }, {});

    const currentTextFilters = textFilterSlugs.reduce<ArtsTableQuery['filters']>((values, slug) => {
      values[slug] = query.filters[slug] ?? '';
      return values;
    }, {});

    if (areFiltersEqual(nextTextFilters, currentTextFilters)) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      onQueryChange({
        ...query,
        page: 1,
        filters: {
          ...query.filters,
          ...nextTextFilters
        }
      });
    }, filterDebounceMs);

    return () => window.clearTimeout(timeoutId);
  }, [filterDebounceMs, filterMode, localFilters, onQueryChange, query, textFilterSlugs]);

  const activeCount = useMemo(
    () => Object.values(filterMode === 'submit' ? localFilters : query.filters).filter(value => !isFilterValueEmpty(value)).length,
    [filterMode, localFilters, query.filters]
  );

  if (!filters.length) {
    return null;
  }

  const getInputStyles = (hasValue: boolean): SxProps<Theme> => {
    if (!hasValue) {
      return {};
    }

    return {
      '& .MuiOutlinedInput-root': {
        '& fieldset': {
          borderColor: 'primary.main',
          borderWidth: '1.5px'
        },
        '&:hover fieldset': {
          borderColor: 'primary.main'
        },
        '&.Mui-focused fieldset': {
          borderColor: 'primary.main',
          borderWidth: '2px'
        }
      },
      '& .MuiInputLabel-root': {
        color: 'primary.main',
        fontWeight: 500
      }
    };
  };

  const updateFilter = (slug: string, value: ArtsTableFilterValue) => {
    const nextFilters = {
      ...query.filters,
      [slug]: value
    };

    onQueryChange({
      ...query,
      page: 1,
      filters: nextFilters
    });
  };

  const updateLocalFilter = (slug: string, value: ArtsTableFilterValue) => {
    setLocalFilters(current => ({
      ...current,
      [slug]: value
    }));
  };

  const clearAllFilters = () => {
    const emptyFilters = normalizeFilterValues(filters, {});
    setLocalFilters(emptyFilters);
    onQueryChange({
      ...query,
      page: 1,
      filters: {}
    });
  };

  const submitFilters = () => {
    onQueryChange({
      ...query,
      page: 1,
      filters: localFilters
    });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="hy-am">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(4, minmax(0, 1fr))'
          },
          gap: 1.5,
          pt: 0.5,
          px: 0,
          pb: 0
        }}
      >
        {filters.map(filter => {
          const currentValue = filterMode === 'submit' ? localFilters[filter.slug] : query.filters[filter.slug];

          if (filter.type === 'date') {
            const dateValue = typeof currentValue === 'string' && currentValue ? dayjs(currentValue) : null;

            return (
              <DatePicker
                key={filter.slug}
                label={filter.label}
                value={dateValue}
                format="DD/MM/YYYY"
                onChange={value => {
                  const formattedValue = value?.isValid() ? value.format('YYYY-MM-DD') : '';
                  if (filterMode === 'submit') {
                    updateLocalFilter(filter.slug, formattedValue);
                  } else {
                    updateFilter(filter.slug, formattedValue);
                  }
                }}
                sx={getInputStyles(Boolean(dateValue))}
                slotProps={{
                  field: {
                    clearable: true
                  },
                  textField: {
                    size: 'small',
                    fullWidth: true
                  }
                }}
              />
            );
          }

          if (filter.type === 'date_range') {
            const rangeValue =
              typeof currentValue === 'object' && currentValue !== null && !Array.isArray(currentValue) ? currentValue : { from: '', to: '' };

            return (
              <Stack key={filter.slug} direction="row" spacing={1}>
                <DatePicker
                  label={`${filter.label} / Սկիզբ`}
                  value={rangeValue.from ? dayjs(rangeValue.from) : null}
                  format="DD/MM/YYYY"
                  onChange={value => {
                    const formattedValue = value?.isValid() ? value.format('YYYY-MM-DD') : '';
                    const nextValue = { ...rangeValue, from: formattedValue };
                    if (filterMode === 'submit') {
                      updateLocalFilter(filter.slug, nextValue);
                    } else {
                      updateFilter(filter.slug, nextValue);
                    }
                  }}
                  sx={getInputStyles(Boolean(rangeValue.from))}
                  slotProps={{
                    textField: {
                      size: 'small',
                      fullWidth: true
                    }
                  }}
                />
                <DatePicker
                  label={`${filter.label} / Վերջ`}
                  value={rangeValue.to ? dayjs(rangeValue.to) : null}
                  format="DD/MM/YYYY"
                  onChange={value => {
                    const formattedValue = value?.isValid() ? value.format('YYYY-MM-DD') : '';
                    const nextValue = { ...rangeValue, to: formattedValue };
                    if (filterMode === 'submit') {
                      updateLocalFilter(filter.slug, nextValue);
                    } else {
                      updateFilter(filter.slug, nextValue);
                    }
                  }}
                  sx={getInputStyles(Boolean(rangeValue.to))}
                  slotProps={{
                    textField: {
                      size: 'small',
                      fullWidth: true
                    }
                  }}
                />
              </Stack>
            );
          }

          if (filter.type === 'select') {
            const selectedOption =
              filter.options?.find(option => String(option.value) === String(currentValue ?? '')) ?? null;

            return (
              <Autocomplete<ArtsApiFilterOption>
                key={filter.slug}
                size="small"
                options={filter.options ?? []}
                value={selectedOption}
                getOptionLabel={option => option.label}
                isOptionEqualToValue={(option, value) => String(option.value) === String(value.value)}
                onChange={(_, option) => {
                  const optionValue = option ? String(option.value) : '';
                  if (filterMode === 'submit') {
                    updateLocalFilter(filter.slug, optionValue);
                  } else {
                    updateFilter(filter.slug, optionValue);
                  }
                }}
                sx={getInputStyles(Boolean(selectedOption))}
                renderInput={params => <TextField {...params} label={filter.label} />}
              />
            );
          }

          if (filter.type === 'multi_select') {
            const selectedOptions = (Array.isArray(currentValue) ? currentValue : []).map(value =>
              filter.options?.find(option => String(option.value) === String(value))
            ).filter(Boolean) as ArtsApiFilterOption[];

            return (
              <Autocomplete<ArtsApiFilterOption, true, false, false>
                key={filter.slug}
                multiple
                size="small"
                options={filter.options ?? []}
                value={selectedOptions}
                getOptionLabel={option => option.label}
                isOptionEqualToValue={(option, value) => String(option.value) === String(value.value)}
                onChange={(_, options) => {
                  const optionValues = options.map(option => String(option.value));
                  if (filterMode === 'submit') {
                    updateLocalFilter(filter.slug, optionValues);
                  } else {
                    updateFilter(filter.slug, optionValues);
                  }
                }}
                sx={getInputStyles(selectedOptions.length > 0)}
                renderInput={params => <TextField {...params} label={filter.label} />}
              />
            );
          }

          const textValue = typeof currentValue === 'string' ? currentValue : '';

          return (
            <TextField
              key={filter.slug}
              size="small"
              label={filter.label}
              value={textValue}
              onChange={event => {
                const nextValue = event.target.value;
                if (filterMode === 'submit') {
                  updateLocalFilter(filter.slug, nextValue);
                } else {
                  updateLocalFilter(filter.slug, nextValue);
                }
              }}
              sx={getInputStyles(Boolean(textValue))}
              slotProps={{
                input: {
                  endAdornment: textValue ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => updateLocalFilter(filter.slug, '')}
                        edge="end"
                        sx={{ p: 0.25, mr: -0.5 }}
                      >
                        <ClearIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null
                }
              }}
            />
          );
        })}

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gridColumn: { xs: '1', sm: '1 / -1' },
            mt: 1.25,
            flexWrap: 'wrap',
            gap: 1.5
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1.5,
              py: 0.5,
              borderRadius: '6px',
              bgcolor: activeCount > 0 ? 'primary.50' : 'grey.100',
              border: '1px solid',
              borderColor: activeCount > 0 ? 'primary.100' : 'grey.200',
              color: activeCount > 0 ? 'primary.700' : 'text.secondary',
              fontSize: '12.5px',
              fontWeight: 600
            }}
          >
            <FilterAltIcon sx={{ fontSize: 16 }} />
            <span>{activeCount} Ակտիվ</span>
          </Box>

          {filterMode === 'submit' ? (
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <Button variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={clearAllFilters} disabled={activeCount === 0}>
                Մաքրել
              </Button>
              <Button variant="contained" color="primary" startIcon={<SearchIcon />} onClick={submitFilters}>
                Որոնել
              </Button>
            </Box>
          ) : (
            <Button variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={clearAllFilters} disabled={activeCount === 0}>
              Մաքրել
            </Button>
          )}
        </Box>
      </Box>
    </LocalizationProvider>
  );
};
