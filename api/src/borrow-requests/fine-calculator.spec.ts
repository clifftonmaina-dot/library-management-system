import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  const ratePerDay = 50;

  it('should return zero for an on-time return', () => {
    const dueDate = new Date('2026-12-01T10:00:00');
    const returnDate = new Date('2026-12-01T15:00:00');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(0);
  });

  it('should calculate a fine for a late return', () => {
    const dueDate = new Date('2026-12-01T10:00:00');
    const returnDate = new Date('2026-12-04T15:00:00');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(150);
  });

  it('should return zero for an early return', () => {
    const dueDate = new Date('2026-12-05T10:00:00');
    const returnDate = new Date('2026-12-01T15:00:00');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(0);
  });

  it('should throw an error for invalid inputs', () => {
    expect(() =>
      calculateFine(new Date('invalid'), new Date('2026-12-01'), ratePerDay),
    ).toThrow('Invalid fine calculation input.');
  });
});