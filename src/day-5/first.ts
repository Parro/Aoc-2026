import addPermutations from './addPermutation';
import pressButton from './pressButton';

type Main = (input: string) => number;

const main: Main = (input) => {
  const buttons = input.split(' ');
  console.log('🚀 ~ buttons:', buttons);
  const initials = buttons.filter(
    (button) => pressButton({ previousNumber: 0, button }) > 0
  );
  console.log('🚀 ~ initials:', initials);
  const permutations = initials.reduce<string[][]>((acc, initial) => {
    const perms = addPermutations({ elements: buttons, initial, maxEl: 3 });
    return [...acc, ...perms];
  }, []);

  // console.log('🚀 ~ permutations:', permutations);
  const numbers = permutations.map((permutation) => {
    // console.log('🚀 ~ permutation:', permutation);
    const result = permutation.reduce((acc, el) => {
      // console.log('🚀 ~ acc:', acc);
      acc = pressButton({ previousNumber: acc, button: el });
      // console.log('🚀 ~ el:', el);
      // console.log('🚀 ~ acc:', acc);
      return acc;
    }, 0);
    // console.log('🚀 ~ result:', result);
    return result;
  });
  // console.log(
  //   '🚀 ~ numbers:',
  //   numbers.sort((a, b) => a - b)
  // );
  const numbersUnique = numbers.filter(
    (number, index) => numbers.indexOf(number) === index
  );
  // console.log('🚀 ~ numbersUnique:', numbersUnique);
  return numbersUnique.reduce((sum, number) => sum + number, 0);
};

export { main };
