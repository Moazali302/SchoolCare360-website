import { toPakistanPhone } from './phone';

describe('toPakistanPhone', () => {
  it.each(['0300-1234567', '+92 300 1234567', '00923001234567', '923001234567', '3001234567'])(
    'accepts %s',
    (value) => expect(toPakistanPhone(value)).toBe('+923001234567'),
  );

  it.each(['', '12345', '0300 12345678', '+1 415 555 01234'])('rejects "%s"', (value) =>
    expect(toPakistanPhone(value)).toBeNull(),
  );
});
