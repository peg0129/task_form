export const isFullName = (value: string) => {
    return /^[^\x01-\x7E\xA1-\xDF]+$/.test(value);
};
  