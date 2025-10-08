import isEmail from 'validator/es/lib/isEmail';

export const Validators = {
  validateEmail(text: string): boolean {
    return isEmail(text);
  },

  isYoutubeLink(url: string): boolean {
    const regex =
      /^(https?\:\/\/)?(www\.)?(youtube|youtu|youtube-nocookie)\.(com|be)\/(watch\?v=|v\/|e\/|embed\/|playlist\?list=)([a-zA-Z0-9_-]{11})/;
    return regex.test(url);
  },
};
