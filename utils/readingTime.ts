const WORDS_PER_MINUTE = 200;

export const calculateReadingTime = (text: string): number => {
  if (!text) return 0;
  const wordCount = text.trim().split(/\s+/).length;
  const time = Math.ceil(wordCount / WORDS_PER_MINUTE);
  return time;
};
