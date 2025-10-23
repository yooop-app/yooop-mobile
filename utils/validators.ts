import isEmail from 'validator/es/lib/isEmail';

export const Validators = {
  validateEmail(text: string): boolean {
    return isEmail(text);
  },

  isYoutubeLink(url: string): boolean {
    const regex =
      /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\/(watch\?v=|embed\/|v\/|e\/|playlist\?list=|shorts\/)?([a-zA-Z0-9_-]{11})([&?]\S*)?$/;
    return regex.test(url);
  },
};
