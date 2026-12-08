type Octet = (args: { previousNumber: number }) => number;

const octet: Octet = ({ previousNumber }) => {
  const currentNumber = previousNumber.toString(8);

  return Number(currentNumber);
};

export default octet;
