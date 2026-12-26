export function formatRupees(amount: number): string {
  const sign = amount < 0 ? '− ' : '';
  return `${sign}Rs ${Math.abs(Math.round(amount)).toLocaleString('en-US')}`;
}

export function percentOf(part: number, total: number): number {
  return Math.round((part / total) * 100);
}
