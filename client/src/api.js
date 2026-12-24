async function request(path, options = {}) {
  const response = await fetch(`/api/applications${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed.');
  return data;
}

export const api = {
  list: () => request(''),
  stats: () => request('/stats'),
  create: data => request('', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: id => request(`/${id}`, { method: 'DELETE' })
};
