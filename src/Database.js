export let users = JSON.parse(localStorage.getItem('users')) || [];
export function adduser(user) {
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
}
export  function finduser(id, password) {
  return users.find(
    (item) => item.id === id && item.password === password,
  );
}
