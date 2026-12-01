type SortNumbers = (args: {
  numbers: string[];
  order: 'asc' | 'desc';
}) => [string, number][];

const sortNumbers: SortNumbers = ({ numbers, order }) => {
  const numberOccurrences = numbers.reduce<Record<string, number>>(
    (acc, num) => {
      if (acc[num] === undefined) {
        acc[num] = 0;
      }

      acc[num]++;

      return acc;
    },
    {}
  );

  const sortedNumbers = Object.entries(numberOccurrences).sort((a, b) =>
    order === 'asc' ? a[1] - b[1] : b[1] - a[1]
  );

  return sortedNumbers;
};

export default sortNumbers;
