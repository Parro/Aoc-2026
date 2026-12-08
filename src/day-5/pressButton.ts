import backspace from './backspace';
import concatenate from './concatenate';
import divide from './divide';
import multiply from './multiply';
import octet from './octet';
import replace from './replace';

type PressButton = (args: { previousNumber: number; button: string }) => number;

const previousNumber: PressButton = ({ previousNumber, button }) => {
  if (button === '[oct]') {
    return octet({ previousNumber });
  } else if (button === '[bksp]') {
    return backspace({ previousNumber });
  } else if (button.indexOf('/') > -1) {
    const number = Number(
      button.replace('[', '').replace('/', '').replace(']', '')
    );

    return divide({ previousNumber, number });
  } else if (button.indexOf('*') > -1) {
    const number = Number(
      button.replace('[', '').replace('*', '').replace(']', '')
    );

    return multiply({ previousNumber, number });
  } else if (button.indexOf('->') > -1) {
    const replaceString = button.replace('[', '').replace(']', '');

    const numberParts = replaceString.split('->');
    const [searchNumber, replaceNumber] = numberParts;

    return replace({
      previousNumber,
      searchNumber: Number(searchNumber),
      replaceNumber: Number(replaceNumber),
    });
  } else {
    const number = Number(button.replace('[', '').replace(']', ''));

    return concatenate({
      previousNumber,
      number,
    });
  }
};

export default previousNumber;
