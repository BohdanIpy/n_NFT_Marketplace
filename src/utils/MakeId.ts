const CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';
const CHARS_LENGTH = CHARS.length;

export const makeId = (length: number): string => {
  const cleanLength = Math.floor(length);
  let result = '';

  for (let i = 0; i < cleanLength; i++) {
    const randomIndex = Math.floor(Math.random() * CHARS_LENGTH);
    result += CHARS[randomIndex];
  }

  return result;
};
