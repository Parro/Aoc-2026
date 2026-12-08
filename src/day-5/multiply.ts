type Multiply = (args: { previousNumber: number; number: number }) => number;

const multiply: Multiply = ({ previousNumber, number }) => {
  const currentNumber = previousNumber * number;

  return Number(currentNumber);
};

export default multiply;
