const API_BASE_URL = "http://192.168.0.249:8000";

export async function getEquipment() {
  const response = await fetch(`${API_BASE_URL}/api/equipment`);
  if (!response.ok) throw new Error("Failed to fetch equipment");
  return response.json();
}

export async function getStorage() {
  const response = await fetch(`${API_BASE_URL}/api/storage`);
  if (!response.ok) throw new Error("Failed to fetch storage");
  return response.json();
}

export async function getBookings() {
  const response = await fetch(`${API_BASE_URL}/api/bookings`);
  if (!response.ok) throw new Error("Failed to fetch bookings");
  return response.json();
}

export async function createBooking(bookingData) {
  const response = await fetch(`${API_BASE_URL}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  if (!response.ok) throw new Error("Failed to create booking");
  return response.json();
}
// ADD NEW EQUIPMENT
export async function createEquipment(equipmentData) {
  const response = await fetch(`${API_BASE_URL}/api/equipment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(equipmentData),
  });

  if (!response.ok) {
    throw new Error("Failed to add equipment");
  }

  return response.json();
}
export async function updateEquipmentAvailability(id, available) {
  const response = await fetch(
    `${API_BASE_URL}/api/equipment/${id}/availability?available=${available}`,
    {
      method: "PATCH",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update equipment availability");
  }

  return response.json();
}
export async function createStorage(storageData) {
  const response = await fetch(`${API_BASE_URL}/api/storage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(storageData),
  });

  if (!response.ok) {
    throw new Error("Failed to add storage");
  }

  return response.json();
}
