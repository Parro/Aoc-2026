type AddPermutations = (args: {
  elements: string[];
  initial: string;
  maxEl: number;
}) => string[][];

// const recurringReduce = ({ elements, maxEl, indexes }) => {
//   const combinations: string[][] = [];
//   for (let i = 0; i < elements.length; i++) {
//     indexes.push(i);
//     console.log('🚀 ~ indexes:', indexes);

//     if (indexes.length === maxEl) {
//       console.log('maxEl')
//       indexes.forEach((index: number) => {
//         combinations.push(elements[index]);
//       });
//       break;
//     } 
//       console.log('recur')
//       recurringReduce({ elements, maxEl, indexes });
    
//   }
//   console.log('🚀 ~ combinations:', combinations);
//   return combinations;
// };

const addPermutations: AddPermutations = ({ elements, initial, maxEl }) => {
  console.log('🚀 ~ maxEl:', maxEl);
  const twoEl = elements.reduce<string[][]>((acc1, el1) => {
    const newEl1 = elements.reduce<string[][]>((acc2, el2) => {
      if (el1 === initial) {
        acc2.push([el1, el2]);
        // console.log('🚀 ~ acc2:', acc2);
      }
      return acc2;
    }, []);
    // console.log('🚀 ~ newEl1:', newEl1);
    return [...acc1, ...newEl1];
  }, []);

  if (maxEl === 2) {
    return [[initial], ...twoEl];
  }

  const threeEl = elements.reduce<string[][]>((acc1, el1) => {
    const newEl1 = elements.reduce<string[][]>((acc2, el2) => {
      const newEl2 = elements.reduce<string[][]>((acc3, el3) => {
        if (el1 === initial) {
          acc3.push([el1, el2, el3]);
          // console.log('🚀 ~ acc3:', acc3);
        }
        return acc3;
      }, []);
      // console.log('🚀 ~ newEl2:', newEl2);
      return [...acc2, ...newEl2];
    }, []);

    return [...acc1, ...newEl1];
  }, []);

  if (maxEl === 3) {
    return [[initial], ...twoEl, ...threeEl];
  }

  // console.log('🚀 ~ threeEl:', threeEl);
  // const next = previous.reduce<string[][]>((acc, el) => {
  //   console.log('🚀 ~ el:', el);
  //   const newPerm = elements.reduce<string[][]>((permAcc, permEl) => {
  //     console.log('🚀 ~ permEl:', permEl);
  //     permAcc.push([...el, permEl]);
  //     console.log('🚀 ~ permAcc:', permAcc);
  //     return permAcc;
  //   }, []);
  //   console.log('🚀 ~ newPerm:', newPerm);
  //   console.log('🚀 ~ acc:', acc);
  //   return [...acc, ...newPerm];
  // }, []);
  // console.log('🚀 ~ next:', next);

  // // if (previous.length < maxElements) {
  //   const otherElements = elements.splice(1);
  //   if(otherElements.length===0){
  //     return next;
  //   }
  //   return addPermutations({
  //     elements: otherElements,
  //     previous: next,
  //     maxElements,
  //   });
  // // }

  return [[initial]];
};

export default addPermutations;
