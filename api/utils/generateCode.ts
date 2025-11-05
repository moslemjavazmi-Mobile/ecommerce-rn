// export const generateCode = (length = 5): string => {
//   return Math.floor(10000 + Math.random() * 90000)
//     .toString()
//     .slice(0, length);
// };

//api/utils/generateCode.ts
// api/utils/generateCode.ts
export const generateCode = (length = 6): string => {
  // length بین 1 تا 9 قابل قبول است
  const min = 10 ** (length - 1);
  const max = 10 ** length - 1;
  const num = Math.floor(Math.random() * (max - min + 1)) + min;
  return num.toString();
};
