const sizes: number[] = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40];
const sides: string[] = ['Top', 'Left', 'Bottom', 'Right'];

export const SPACES: any = {};
export const POSITIONS: any = {};

// Generate margin and padding classes
sizes.forEach(size => {
  SPACES[`m-${size}`] = {
    margin: size,
  };

  SPACES[`p-${size}`] = {
    padding: size,
  };

  // Generate margin, padding and position classes for each side
  sides.forEach(side => {
    SPACES[`m${side}-${size}`] = {
      [`margin${side}`]: size,
    };

    SPACES[`-m${side}-${size}`] = {
      [`margin${side}`]: -size,
    };

    SPACES[`p${side}-${size}`] = {
      [`padding${side}`]: size,
    };

    SPACES[`-p${side}-${size}`] = {
      [`padding${side}`]: size,
    };

    POSITIONS[`${side.toLowerCase()}-${size}`] = {
      [`${side.toLowerCase()}`]: size,
    };
  });
});

export const COLORS = {
  white: '#FFFFFF',
  black: '#000000',
  textBlack: '#141414',
  darkGray: '#5D5D5D',
  midGray: '#828282',
  lightGray: '#F0F0F0',
  gray: '#B2B2B2',
  pink: '#CFA6FC',
  peach: '#F2B6AD',
  lightBlue: '#8BD2DE',
  warning: '#EF4B2E',
  red: '#DB3056',
  apricot: '#FDE8E1',
};

export const SIZES = {
  font10: 10,
  font12: 12,
  font14: 14,
  font16: 16,
  font18: 18,
  font20: 20,
  font22: 22,
  font24: 24,
};

const Theme = { SPACES, POSITIONS, COLORS, SIZES };

export default Theme;
