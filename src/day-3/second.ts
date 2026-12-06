type Main = (input: string) => number;

const main: Main = (input) => {
  const grid = input.split('\n').map((row) => row.split(''));

  console.log('🚀 ~ grid:', grid);
  let found = 0;
  const columnLength = grid.length - 1;
  for (let rowIndex = 0; rowIndex < grid.length - 1; rowIndex++) {
    const rowLength = grid[rowIndex].length - 1;
    for (let columnIndex = 0; columnIndex < rowLength; columnIndex++) {
      const column = grid[rowIndex][columnIndex];
      // console.log('🚀 ~ column:', column);
      console.log('🚀 ~ rowIndex,columnIndex:', rowIndex, columnIndex);

      if (column === '#') {
        for (let i = 1; i < rowLength - rowIndex + 1; i++) {
          for (let drift = 0; drift <= rowLength - rowIndex - i; drift++) {
            console.log('🚀 ~ rowIndex:', rowIndex);
            console.log('🚀 ~ columnIndex:', columnIndex);
            console.log('🚀 ~ i:', i);
            console.log('🚀 ~ drift:', drift);

            console.log('x2', Math.min(rowIndex + drift, rowLength));
            console.log('y2', Math.min(columnIndex + i, columnLength));
            console.log('x3', Math.min(rowIndex + drift + i, rowLength));
            console.log('y3', Math.min(columnIndex - drift + i, columnLength));
            console.log('x4', Math.min(rowIndex + i, rowLength));
            console.log('y4', Math.min(columnIndex - drift, columnLength));
            console.log(
              '🚀 ~ grid[rowIndex+ drift][columnIndex + drift + i]:',
              grid[rowIndex + drift][columnIndex + i]
            );
            console.log(
              '🚀 ~ grid[rowIndex + drift + i][columnIndex - drift + i]:',
              grid[rowIndex + drift + i][columnIndex - drift + i]
            );
            console.log(
              '🚀 ~ grid[rowIndex - drift + i][columnIndex- drift]:',
              grid[rowIndex + i][columnIndex - drift]
            );
            if (
              grid[Math.min(rowIndex + drift, rowLength)][
                Math.min(columnIndex + i, columnLength)
              ] === '#' &&
              grid[Math.min(rowIndex + drift + i, rowLength)][
                Math.min(columnIndex - drift + i, columnLength)
              ] === '#' &&
              grid[Math.min(rowIndex + i, rowLength)][
                Math.min(columnIndex - drift, columnLength)
              ] === '#'
            ) {
              found++;
            }
          }
          console.log('🚀 ~ found:', found);
        }
      }
    }
  }

  /**
      0,1
      1,0
      2,2
      1,2


      0,1.    0,0   0,1. 0,2
      1,4.    0,4.  1,0. 2,0
      3,0.    4,0.  0,1. 0,2
      4,3.    4,4.  1,1. 2,2


      0,2
      2,0
      4,2
      2,4
      */
  return found;
};

export { main };
