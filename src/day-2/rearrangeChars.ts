type RearrangeChars = (args: {
  waypoints: string;
  programChars: string[];
}) => string[];

const rearrangeChars: RearrangeChars = ({ waypoints, programChars }) => {
  const reorderedWaypoints = [...waypoints.slice(1), waypoints[0]];

  return programChars.sort(
    (a, b) => reorderedWaypoints.indexOf(b) - reorderedWaypoints.indexOf(a)
  );
};

export default rearrangeChars;
