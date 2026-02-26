const BASE_URL = "https://webinars.webdev.education-services.ru/sp7-api";

export function initData() {
  let sellers, customers, lastResult, lastQuery;
  const mapRecords = (data) =>
    data.map((item) => ({
      id: item.receipt_id,
      date: item.date,
      seller: sellers[item.seller_id],
      customer: customers[item.customer_id],
      total: item.total_amount,
    }));
  async function getIndexes() {
    if (!customers || !sellers) {
      [sellers, customers] = await Promise.all([
        fetch(`${BASE_URL}/sellers`).then((res) => res.json()),
        fetch(`${BASE_URL}/customers`).then((res) => res.json()),
      ]);
    }
    return { customers, sellers };
  }
  async function getRecords(query, isUpdated = false) {
    const searchParams = new URLSearchParams(query);
    const nextQuery = searchParams.toString();
    if (lastQuery === nextQuery) {
      return lastResult;
    }
    const res = await fetch(`${BASE_URL}/records?${nextQuery}`);
    const body = await res.json();
    lastQuery = nextQuery;
    lastResult = { total: body.total, items: mapRecords(body.items) };
    return lastResult;
  }
  return { getIndexes, getRecords };
}
