const BASE_N = 1388;
const BASE_DATE = new Date(Date.UTC(2025, 11, 19)); 

export function getCemantixN(date = new Date()): number {
  const todayUTC = new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate()
    )
  );

  const diffMs = todayUTC.getTime() - BASE_DATE.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return BASE_N + diffDays;
}
