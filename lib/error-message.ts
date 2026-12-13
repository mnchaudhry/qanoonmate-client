export const getErrorMessage = (error: any, fallback: string): string => {
  return error?.response?.data?.message || fallback;
};
