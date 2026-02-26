export function initFiltering(elements) {

  function updateFiltering(elements, indexes) {
 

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
  }
  function applyFiltering(query, state, action) {
    if (action && action.name === "clear") {
      const input = action.closest(".filter-wrapper").querySelector("input");

      const field = action.dataset.field;
      if (input.value) {
        input.value = "";
        state[field] = "";
      }
    }

    const filter = {};
    // return data.filter((el) => compare(el, state));
    Object.keys(elements).forEach((key) => {
      if (elements[key].value) {
        const inputValue = elements[key].value;
        filter[`filter[${elements[key].name}]`] = inputValue;
      }
    });
    return Object.assign({}, query, filter);
  }
  return { applyFiltering, updateFiltering };
}
