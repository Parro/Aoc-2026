import sortNumbers from './sortNumbers';

type Main = (input: string) => number;

const main: Main = (input) => {
  const numbers = input.split('\n');

  const sortedNumbers = sortNumbers({ numbers, order: 'desc' });

  const [first, second, third] = sortedNumbers;

  return Number(first[0]) * Number(second[0]) * Number(third[0]);
};

export { main };
