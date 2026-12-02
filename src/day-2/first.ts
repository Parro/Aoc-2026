import getDistances from './getDistances';

type Main = (input: string) => number;

const main: Main = (input) => {
  const waypoints = 'roygbv';

  const partialInput = input.slice(0).split('');
  const distances = getDistances({ programChars: partialInput, waypoints });

  const totalDistances = distances.reduce((tot, dist) => tot + dist, 0);

  return totalDistances;
};

export { main };
