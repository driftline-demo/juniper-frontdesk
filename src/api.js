const BASE = window.JUNIPER_API || 'http://localhost:3000';

async function request(method, path, body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', 'X-Member-Id': localStorage.getItem('memberId') || 'demo' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}

export const listBookings = () => request('GET', '/bookings');
export const cancelBooking = (id) => request('DELETE', `/bookings/${id}`);
