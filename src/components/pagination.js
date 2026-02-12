import { getPages } from "../lib/utils.js";

export const initPagination = (
  { pages, fromRow, toRow, totalRows },
  createPage,
) => {
  const pageTemplate = pages.firstElementChild.cloneNode(true);

  pages.firstElementChild.remove();
  return (data, state, action) => {
    let currentPage = state.page;
    const rowsPerPage = state.rowsPerPage;
    const countPage = Math.ceil(data.length / rowsPerPage);

    if (action)
      switch (action.name) {
        case "next":
          currentPage = Math.min(countPage, currentPage + 1);
          break;
        case "prev":
          currentPage = Math.max(1, currentPage - 1);
          break;
        case "first":
          currentPage = 1;
          break;
        case "last":
          currentPage = countPage;
          break;
      }
    const visublePages = getPages(currentPage, countPage, 10);

    pages.replaceChildren(
      ...visublePages.map((el) => {
        const pageEl = pageTemplate.cloneNode(true);
        return createPage(pageEl, el, el === currentPage);
      }),
    );
    totalRows.textContent = data.length;
    fromRow.textContent = rowsPerPage * (currentPage - 1) + 1;
    toRow.textContent = Math.min(currentPage * rowsPerPage, data.length);
    const skip = (currentPage - 1) * rowsPerPage;
    return data.slice(skip, skip + rowsPerPage);
  };
};
