import { Box, Button, Popover, Typography } from '@mui/material';
import { useState } from 'react';

type ArtsTruncatedTextProps = {
  text: string;
  limit?: number;
};

export const ArtsTruncatedText = ({ text, limit = 100 }: ArtsTruncatedTextProps) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  if (!text || text.length <= limit) {
    return <Typography variant="body2">{text}</Typography>;
  }

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const displayText = `${text.slice(0, limit)}...`;

  return (
    <Typography variant="body2" component="span">
      {displayText}{' '}
      <Button
        size="small"
        onClick={handleClick}
        sx={{
          p: 0,
          minWidth: 0,
          fontSize: 'inherit',
          fontWeight: 600,
          textTransform: 'none',
          verticalAlign: 'baseline',
          ml: 0.5,
          color: 'primary.main',
          '&:hover': {
            bgcolor: 'transparent',
            textDecoration: 'underline'
          }
        }}
      >
        Տեսնել ավելին
      </Button>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        slotProps={{
          paper: {
            sx: {
              p: 2,
              maxWidth: 380,
              minWidth: 260,
              borderRadius: '12px',
              overflow: 'visible',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              mt: 1.5,
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                left: 24,
                width: 12,
                height: 12,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                borderTop: '1px solid',
                borderLeft: '1px solid',
                borderColor: 'divider',
                zIndex: 0,
              },
            }
          }
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.primary', 
              lineHeight: 1.6,
              wordBreak: 'break-word',
              fontSize: '13.5px'
            }}
          >
            {text}
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1.5 }}>
            <Button
              size="small"
              onClick={handleClose}
              sx={{
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'none',
                color: 'text.secondary',
                px: 1.5,
                py: 0.5,
                borderRadius: '6px',
                '&:hover': {
                  bgcolor: 'action.hover',
                  color: 'text.primary'
                }
              }}
            >
              Փակել
            </Button>
          </Box>
        </Box>
      </Popover>
    </Typography>
  );
};
