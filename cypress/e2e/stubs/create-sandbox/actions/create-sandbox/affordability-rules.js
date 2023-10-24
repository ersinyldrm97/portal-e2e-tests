import { isNil } from 'lodash';

function setTypeOfIncome(typeofIncome) {
  if (isNil(typeofIncome)) return typeofIncome;
}

function setIncreaseOrDecrease(increaseOrDecrease) {
  if (isNil(increaseOrDecrease)) return increaseOrDecrease;
}

export function fill(props) {
  const { typeofIncome, increaseOrDecrease } = props;

  setTypeOfIncome(typeofIncome);
  setIncreaseOrDecrease(increaseOrDecrease);
}
