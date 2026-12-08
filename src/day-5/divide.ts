type Divide = (args: { previousNumber: number; number: number }) => number;

const divide: Divide = ({ previousNumber, number }) => {
  const currentNumber = previousNumber / number;

  return Math.floor(currentNumber);
};

export default divide;
