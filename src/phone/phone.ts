/**
 * Validocs - library for document and pattern validation.
 * Module: PHONE (Brazilian telephone numbers)
 */

export type Phone = string;

export interface Options {
	strict?: boolean;
}

/** Brazilian DDD codes by state. The Federal District shares 61 with parts of Goiás. */
const regions: Record<string, string> = {
	11: 'SP', 12: 'SP', 13: 'SP', 14: 'SP', 15: 'SP', 16: 'SP', 17: 'SP', 18: 'SP', 19: 'SP',
	21: 'RJ', 22: 'RJ', 24: 'RJ', 27: 'ES', 28: 'ES',
	31: 'MG', 32: 'MG', 33: 'MG', 34: 'MG', 35: 'MG', 37: 'MG', 38: 'MG',
	41: 'PR', 42: 'PR', 43: 'PR', 44: 'PR', 45: 'PR', 46: 'PR', 47: 'SC', 48: 'SC', 49: 'SC',
	51: 'RS', 53: 'RS', 54: 'RS', 55: 'RS',
	61: 'DF GO', 62: 'GO', 63: 'TO', 64: 'GO', 65: 'MT', 66: 'MT', 67: 'MS', 68: 'AC', 69: 'RO',
	71: 'BA', 73: 'BA', 74: 'BA', 75: 'BA', 77: 'BA', 79: 'SE',
	81: 'PE', 82: 'AL', 83: 'PB', 84: 'RN', 85: 'CE', 86: 'PI', 87: 'PE', 88: 'CE', 89: 'PI',
	91: 'PA', 92: 'AM', 93: 'PA', 94: 'PA', 95: 'RR', 96: 'AP', 97: 'AM', 98: 'MA', 99: 'MA'
};

/** Keep only the digits, including the country code if present. */
export function unmask(phone: Phone): Phone {
	return phone.replace(/\D/g, '');
}

// Without a plus sign, 55 is also a valid DDD until the number exceeds 11 digits.
function split(phone: Phone) {
	const digits = unmask(phone);
	const international = /^\s*\+/.test(phone) || digits.length > 11;
	const country = international ? digits.slice(0, 2) : '';
	const national = digits.slice(country.length);

	const area = national.slice(0, 2);
	return { country, area, subscriber: national.slice(2) };
}

/** Get the Brazilian country code. */
export function ddi(phone: Phone): string | undefined {
	const { country } = split(phone);
	return country === '55' ? country : undefined;
}

/** Get a valid Brazilian area code, even from a partial number. */
export function ddd(phone: Phone): string | undefined {
	const { country, area } = split(phone);
	return validArea(country, area) ? area : undefined;
}

function validArea(country: string, area: string): boolean {
	return (!country || country === '55') && !!regions[area];
}

/** Mask a complete or partially typed Brazilian phone number. */
export function mask(phone: Phone): Phone {
	const { country, area, subscriber } = split(phone);
	const prefix = country ? '+' + country : '';
	if (!area) {
		return prefix;
	}

	const group = subscriber.startsWith('9') ? 5 : 4;
	const local = [subscriber.slice(0, group), subscriber.slice(group, group + 4)].filter(Boolean).join('-');
	const code = '(' + area + (area.length === 2 ? ')' : '');

	return [prefix, code, local].filter(Boolean).join(' ');
}

/** Validate a landline or mobile number, optionally requiring its exact mask. */
export function test(phone: Phone, options: Options = {}): boolean {
	const { country, area, subscriber } = split(phone);
	if (!validArea(country, area) || !/^(?:[2-5]\d{7}|9\d{8})$/.test(subscriber)) {
		return false;
	}

	return !options.strict || phone === mask(phone);
}

/** Get the state abbreviations served by the DDD. */
export function region(phone: Phone, options: Options = {}): string | undefined {
	if (options.strict && !test(phone, options)) {
		return undefined;
	}

	const area = ddd(phone);
	return area ? regions[area] : undefined;
}
