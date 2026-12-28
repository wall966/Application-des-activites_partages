/** Âge en années révolues à la date `today`, à partir d'une date « AAAA-MM-JJ ». */
export function ageOn(birthDate: string, today = new Date()) {
  const [y, m, d] = birthDate.split('-').map(Number)
  if (!y || !m || !d) return NaN
  let age = today.getFullYear() - y
  const beforeBirthday = today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)
  if (beforeBirthday) age -= 1
  return age
}

export const MIN_AGE = 18
