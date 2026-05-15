export const capacityStrategies = {
  full: {
    matches: (gymClass) => gymClass.booked >= gymClass.capacity,
    label: 'Full',
  },
  almostFull: {
    matches: (gymClass) => gymClass.booked / gymClass.capacity >= 0.85,
    label: 'Almost full',
  },
  open: {
    matches: () => true,
    label: 'Open',
  },
};

export function resolveClassCapacity(gymClass, strategies = capacityStrategies) {
  return Object.values(strategies).find((strategy) => strategy.matches(gymClass)).label;
}
