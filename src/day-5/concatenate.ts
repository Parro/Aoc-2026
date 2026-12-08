type Concatenate = (args: { previousNumber: number; number: number }) => number;

const concatenate: Concatenate = ({ previousNumber, number }) => {
  const currentNumber =
    previousNumber === 0 ? number : `${previousNumber}${number}`;

  return Number(currentNumber);
};

export default concatenate;
