// Ceny a jejich formátování. Žádné lokální importy (načítají ho i testy).

export const BASE_HOURLY_RATE = 800;

export type PriceSpec = {
  amount: number;
  /** Cena je minimální („od“). */
  from?: boolean;
  /** Jednotka, ke které se cena vztahuje. */
  unit?: 'h' | '60 min';
  /** Hardware se účtuje zvlášť. */
  plusHardware?: boolean;
};

const numberFormat = new Intl.NumberFormat('cs-CZ');

export function roundToHundreds(value: number): number {
  return Math.round(value / 100) * 100;
}

/** Cena práce po úpravě podle vzdálenosti (koeficient lokality). */
export function calculateLocalServicePrice(basePrice: number, distanceCoefficient = 1): number {
  return roundToHundreds(basePrice * distanceCoefficient);
}

export function formatPrice(value: number): string {
  return `${numberFormat.format(value)} Kč`;
}

export function formatFromPrice(value: number): string {
  return `od ${formatPrice(value)}`;
}

/** Zachová předponu „od“, jednotku („/ h“) i dodatek „+ hardware“. */
export function formatPriceSpec(spec: PriceSpec): string {
  const unit = spec.unit ? ` / ${spec.unit}` : '';
  const hardware = spec.plusHardware ? ' + hardware' : '';
  return `${spec.from ? 'od ' : ''}${formatPrice(spec.amount)}${unit}${hardware}`;
}

export const PRICE_ON_REQUEST = 'podle rozsahu';
