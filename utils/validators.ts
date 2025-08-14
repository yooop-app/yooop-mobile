import isEmail from 'validator/es/lib/isEmail';

export const Validators = {
  validateEmail(text: string): boolean {
    return isEmail(text);
  },
};
