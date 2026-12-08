const API_BASE_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, { method = 'GET', body, token } = {}) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return data;
}

export function registerUser(payload) {
  return request('/v1/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export function loginUser(payload) {
  return request('/v1/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export function getDoctors(token) {
  return request('/v1/doctors', { token });
}

export function getMyAppointments(token) {
  return request('/v1/appointments/my', { token });
}

export function createAppointment(payload, token) {
  return request('/v1/appointments', {
    method: 'POST',
    body: payload,
    token,
  });
}

export function cancelAppointment(id, token) {
  return request(`/v1/appointments/${id}/cancel`, {
    method: 'PATCH',
    token,
  });
}

