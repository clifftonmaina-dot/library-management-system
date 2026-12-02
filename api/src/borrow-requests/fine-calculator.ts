export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (
    Number.isNaN(dueDate.getTime()) ||
    Number.isNaN(returnDate.getTime()) ||
    ratePerDay < 0
  ) {
    throw new Error('Invalid fine calculation input.');
  }

  const dueDay = Date.UTC(
    dueDate.getFullYear(),
    dueDate.getMonth(),
    dueDate.getDate(),
  );

  const returnDay = Date.UTC(
    returnDate.getFullYear(),
    returnDate.getMonth(),
    returnDate.getDate(),
  );

  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  const daysLate = Math.max(
    0,
    Math.ceil((returnDay - dueDay) / millisecondsPerDay),
  );

  return daysLate * ratePerDay;
}