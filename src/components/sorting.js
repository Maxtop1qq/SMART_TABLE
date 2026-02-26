import { sortMap } from "../lib/sort.js";

export function initSorting(columns) {
  return (query, action) => {
    let field = null;
    let order = null;
    if (action && action.name === "sort") {
      action.dataset.value = sortMap[action.dataset.value];
      order = action.dataset.value;
      field = action.dataset.field;

      columns.forEach((element) => {
        if (element.dataset.field !== field) {
          element.dataset.value = "none";
        }
      });
    } else {
      columns.forEach((element) => {
        if (element.dataset.value !== "none") {
          field = element.dataset.field;
          order = element.dataset.value;
        }
      });
    }

    const sort = field && order !== "none" ? `${field}:${order}` : null;

    return sort ? Object.assign({}, query, { sort }) : query;
  };
}
