const experienceStart = new Date("2022-12-01");

export function getYearsOfExperience(now = new Date()): number {
  const years = now.getUTCFullYear() - experienceStart.getUTCFullYear();
  return now.getUTCMonth() < experienceStart.getUTCMonth() ? years - 1 : years;
}
