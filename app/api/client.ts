export async function fetchHello() {
  const response = await fetch("/api/hello");
  if (!response.ok) {
    throw new Error("Failed to fetch hello");
  }
  return response.json();
}