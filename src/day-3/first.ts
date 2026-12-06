type Main = (input: string) => number;

const main: Main = (input) => {
  const grid = input.split('\n').map((row) => row.split(''));

  // console.log('🚀 ~ grid:', grid);
  let found = 0;
  for (let rowIndex = 0; rowIndex < grid.length - 1; rowIndex++) {
    for (
      let columnIndex = 0;
      columnIndex < grid[rowIndex].length;
      columnIndex++
    ) {
      const column = grid[rowIndex][columnIndex];
      // console.log('🚀 ~ column:', column);
      // console.log('🚀 ~ rowIndex,columnIndex:', rowIndex, columnIndex);

      if (column === '#') {
        for (let i = 1; i < grid[rowIndex].length - rowIndex; i++) {
          // console.log('🚀 ~ i:', i);
          // console.log(
          //   '🚀 ~ grid[rowIndex][columnIndex + i]:',
          //   grid[rowIndex][columnIndex + i]
          // );
          // console.log(
          //   '🚀 ~ grid[rowIndex + i][columnIndex] :',
          //   grid[rowIndex + i][columnIndex]
          // );
          // console.log(
          //   '🚀 ~  grid[rowIndex + i][columnIndex]:',
          //   grid[rowIndex + i][columnIndex]
          // );
          if (
            grid[rowIndex][columnIndex + i] === '#' &&
            grid[rowIndex + i][columnIndex + i] === '#' &&
            grid[rowIndex + i][columnIndex] === '#'
          ) {
            found++;
          }
          // console.log('🚀 ~ found:', found);
        }
      }
    }
  }

  return found;
};

export { main };
