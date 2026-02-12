import { createComparison, defaultRules } from "../lib/compare.js";

export function initFiltering(elements, indexes) {
  console.log();
  console.log(indexes);
  console.log(Object.keys(indexes));
  Object.keys(indexes).forEach((element) => {
    elements[element].append(
      ...Object.values(indexes[element]).map((el) => {
        const option = document.createElement("option");
        option.value = el;
        option.textContent = el;

        return option;
      }),
    );
  });

  const compare = createComparison(defaultRules);

  return (data, state, action) => {
    console.log(state);
    if (action && action.name === "clear") {
      const input = action.closest(".filter-wrapper").querySelector("input");
      const field = action.dataset.field;
      if (input.value) {
        input.value = "";
        state[field] = "";
      }
    }

    return data.filter((el) => compare(el, state));
  };
}
