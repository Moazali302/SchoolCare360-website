/** Turns 0300-1234567, 92300... or +92 300 ... into +923001234567, or null when it is not valid. */
export const toPakistanPhone = (value: string): string | null => {
  const local = value.replace(/\D/g, '').replace(/^(0092|92|0)/, '');
  return /^\d{10}$/.test(local) ? `+92${local}` : null;
};
