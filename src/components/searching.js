import { createComparison, rules } from "../lib/compare.js";

export function initSearching(fieldName) {
  // Создаем компаратор для поиска
  const compare = createComparison(
    ["skipEmptyTargetValues"],
    [
      rules.searchMultipleFields(
        fieldName,
        ["date", "customer", "seller"],
        false,
      ),
    ],
  );

  return (data, state, action) => {
    data.forEach((element) => {
      console.log(compare(element, state));
    });
    return data.filter((el) => compare(el, state));
  };
}
