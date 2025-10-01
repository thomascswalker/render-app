import { style } from '@vanilla-extract/css';
import { defaultHeight } from '../private/constants';

export const container = style({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    borderRadius: '4px',
    padding: '8px',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ccc',
    height: defaultHeight,
    width: 'auto',
});
