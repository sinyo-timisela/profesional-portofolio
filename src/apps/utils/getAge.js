export function getAge(dob, t) {
  const age = Math.floor((new Date() - dob) / (365.25 * 24 * 60 * 60 * 1000));
  return `${age} ${t.age}`;
}
