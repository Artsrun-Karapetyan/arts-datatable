import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Button, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Stack, Tooltip } from '@mui/material';
import type { Row } from '@tanstack/react-table';
import { useState } from 'react';
import type { ArtsRowAction } from '../../../types/ArtsDataTableTypes';

type ArtsDataTableRowActionsProps<TData> = {
  row: Row<TData>;
  actions: ArtsRowAction<TData>[];
};

export const ArtsDataTableRowActions = <TData,>({ row, actions }: ArtsDataTableRowActionsProps<TData>) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const visibleActions = actions.filter(action => !action.hidden);

  if (!visibleActions.length) {
    return null;
  }

  if (visibleActions.length <= 2) {
    return (
      <Stack direction="row" spacing={0.5} sx={{ display: 'inline-flex', verticalAlign: 'middle', justifyContent: 'flex-end' }}>
        {visibleActions.map(action => {
          const buttonContent = action.icon ? (
            <IconButton
              size="small"
              color={action.color as any ?? 'default'}
              disabled={action.disabled}
              onClick={() => action.onClick(row)}
              sx={{
                p: 0.5,
                '&:hover': {
                  bgcolor: 'action.hover'
                }
              }}
            >
              {action.icon}
            </IconButton>
          ) : (
            <Button
              size="small"
              variant="outlined"
              color={action.color ?? 'primary'}
              disabled={action.disabled}
              onClick={() => action.onClick(row)}
              sx={{
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'none',
                py: 0.25,
                px: 1,
                minWidth: 0,
                borderRadius: '6px'
              }}
            >
              {action.label}
            </Button>
          );

          return (
            <Tooltip key={action.label} title={action.label} arrow placement="top">
              <span>{buttonContent}</span>
            </Tooltip>
          );
        })}
      </Stack>
    );
  }

  return (
    <>
      <IconButton size="small" onClick={event => setAnchorEl(event.currentTarget)}>
        <MoreVertIcon fontSize="small" />
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        {visibleActions.map(action => (
          <MenuItem
            key={action.label}
            disabled={action.disabled}
            onClick={() => {
              setAnchorEl(null);
              action.onClick(row);
            }}
          >
            {action.icon ? <ListItemIcon>{action.icon}</ListItemIcon> : null}
            <ListItemText primary={action.label} />
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
