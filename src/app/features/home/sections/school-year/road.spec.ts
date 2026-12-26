import { buildRoad } from './road';

describe('buildRoad', () => {
  const road = buildRoad(1200, 12);

  it('has one stop per month, in order', () => {
    expect(road.stops.length).toBe(12);
    expect(road.stops[0].length).toBe(0);
    expect(road.stops[11].length).toBeCloseTo(road.totalLength);
  });

  it('places a stop at its own length', () => {
    const { x, y, length } = road.stops[5];
    expect(road.pointAt(length).x).toBeCloseTo(x);
    expect(road.pointAt(length).y).toBeCloseTo(y);
  });
});
