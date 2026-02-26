export function initSearching(filedname) {
  return (query, state) => {
    if (state.search) {
      return Object.assign({}, query, { [filedname]: state.search });
    } else {
      return query;
    }
  };
}
