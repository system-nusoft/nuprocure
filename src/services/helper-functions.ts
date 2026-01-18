export const options: any = { year: 'numeric', month: 'long', day: 'numeric' };

export const turnicatetext = (maxLength: number, text: string) => {
  const truncatedText =
    text.length > maxLength ? text.slice(0, maxLength) + '...' : text;

  return truncatedText;
};
