export const calculateAge = (birthDate: string): number => {
  const [year, month, day] = birthDate.split('.').map(Number)
  const birth = new Date(year, month - 1, day)
  const today = new Date()
  
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}
