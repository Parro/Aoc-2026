type Replace = (args: {
  previousNumber: number;
  searchNumber: number;
  replaceNumber: number;
}) => number;

const replace: Replace = ({ previousNumber, searchNumber, replaceNumber }) => {
  const currentNumber = `${previousNumber}`.replaceAll(
    `${searchNumber}`,
    `${replaceNumber}`
  );

  return Number(currentNumber);
};

export default replace;
