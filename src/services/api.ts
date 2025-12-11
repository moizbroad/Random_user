export const fetchUsers = async ({ page = 1, results = 20 }) => {
  const response = await fetch(
    `https://randomuser.me/api/?seed=file-challenge-2025&page=${page}&results=${results}`
    // No &gender= anything here!
  );
  return response.json();
}