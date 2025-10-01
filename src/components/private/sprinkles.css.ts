import {
  defineProperties,
  createSprinkles
} from '@vanilla-extract/sprinkles';
import { colors } from './colors';

export const responsiveProperties = defineProperties({
  properties: {
    display: ['none', 'flex', 'block', 'inline'],
    flexDirection: ['row', 'column'],
    justifyContent: [
      'stretch',
      'flex-start',
      'center',
      'flex-end',
      'space-around',
      'space-between'
    ],
    alignItems: [
      'stretch',
      'flex-start',
      'center',
      'flex-end'
      ],
  }
});

export const colorProperties = defineProperties({
  properties: {
    color: colors,
    background: colors
  }
});

export const textProperties = defineProperties({
  properties: {
    fontSize: ['small', 'medium', 'large'],
    fontWeight: ['light', 'normal', 'bold'],
    lineHeight: ['short', 'base', 'tall']
  }
});

export const sprinkles = createSprinkles(
  responsiveProperties,
  colorProperties
);

// It's a good idea to export the Sprinkles type too
export type Sprinkles = Parameters<typeof sprinkles>[0];