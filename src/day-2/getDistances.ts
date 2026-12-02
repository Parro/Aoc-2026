type GetDistances = (args: {
  waypoints: string;
  programChars: string[];
}) => number[];

const getDistances: GetDistances = ({ waypoints, programChars }) => {
  const waypointsLength = waypoints.length;

  let lastPosition = 0;
  const distances = programChars.map((char) => {
    const position = waypoints.indexOf(char);

    let distance = 0;
    if (position > lastPosition) {
      distance = position - lastPosition;
    } else if (position < lastPosition) {
      distance = waypointsLength - (lastPosition - position);
    } else if (position === lastPosition) {
      distance = waypointsLength;
    }
    lastPosition = position;

    return distance;
  });

  return distances;
};

export default getDistances;
