type Backspace = (args: { previousNumber: number }) => number;

const backspace: Backspace = ({ previousNumber }) => {
  const currentNumber = `${previousNumber}`.slice(0, -1);

  return Number(currentNumber);
};

export default backspace;
