export const API_URL = 'http://localhost:5001/api/expenses';

export async function getExpenses() {
  const res = await fetch(API_URL);
  const data = await res.json();

  if (!res.ok) throw Error('Failed getting expenses.');

  return data;
}

export async function deleteExpense(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) throw Error();
  } catch {
    throw Error('Failed deleting your expense.');
  }
}
