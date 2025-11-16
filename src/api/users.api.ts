export async function getUser() {
  const res = await fetch("https://example.com/user");
  return res.json();
}
