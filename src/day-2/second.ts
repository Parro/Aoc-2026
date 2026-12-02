import getDistances from './getDistances';
import rearrangeChars from './rearrangeChars';

type Main = (input: string) => number;

const main: Main = (input) => {
  const waypoints = 'roygbv';

  const partialInput = input.slice(0).split('');

  const rearrangedChars = rearrangeChars({
    programChars: partialInput,
    waypoints,
  });

  const distances = getDistances({ programChars: rearrangedChars, waypoints });

  const totalDistances = distances.reduce((tot, dist) => tot + dist, 0);

  return totalDistances;
};

export { main };
