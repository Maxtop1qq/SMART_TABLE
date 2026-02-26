import { getPages } from "../lib/utils.js";

export const initPagination = (
  { pages, fromRow, toRow, totalRows },
  createPage,
) => {
  const pageTemplate = pages.firstElementChild.cloneNode(true);

  pages.firstElementChild.remove();

  let countPage;
  function applyPagination(query, state, action) {
    const limit = state.rowsPerPage;
    let page = state.page;

    if (action)
      switch (action.name) {
        case "next":
          page = Math.min(countPage, page + 1);
          break;
        case "prev":
          page = Math.max(1, page - 1);
          break;
        case "first":
          page = 1;
          break;
        case "last":
          page = countPage;
          break;
      }
    return Object.assign({}, query, { limit, page });
  }
  function updatePagination(total, { limit, page }) {
    countPage = Math.ceil(total / limit);
    const visublePages = getPages(page, countPage, 10);

    pages.replaceChildren(
      ...visublePages.map((el) => {
        const pageEl = pageTemplate.cloneNode(true);
        return createPage(pageEl, el, el === page);
      }),
    );
    totalRows.textContent = total;
    fromRow.textContent = limit * (page - 1) + 1;
    toRow.textContent = Math.min(page * limit, total);
  }
  return { applyPagination, updatePagination };
};
