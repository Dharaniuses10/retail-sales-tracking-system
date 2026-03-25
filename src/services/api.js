const BASE_URL = "http://localhost:5000/api/sales";

export const getSales = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const addSale = async (sale) => {
  await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(sale)
  });
};

export const deleteSale = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
};