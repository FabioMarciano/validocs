/**
 * phone spec file
 **/

import { PHONE } from '../src';

describe('PHONE', () => {
	describe('test', () => {
		test.each([
			['1123456789', '(11) 2345-6789'],
			['11912345678', '(11) 91234-5678'],
			['552155556789', '+55 (21) 5555-6789'],
			['5585900000000', '+55 (85) 90000-0000']
		])('Should accept %s and require its complete mask in strict mode', (digits, masked) => {
			expect(PHONE.test(digits)).toBe(true);
			expect(PHONE.test(digits, { strict: true })).toBe(false);
			expect(PHONE.test(masked)).toBe(true);
			expect(PHONE.test(masked, { strict: true })).toBe(true);
			expect(PHONE.mask(digits)).toBe(masked);
			expect(PHONE.unmask(masked)).toBe(digits);
		});

		test.each(['11 2345 6789', '(11)91234-5678', '55 (11) 2345-6789', ' (11) 2345-6789 '])(
			'Should accept %s only in loose mode',
			phone => {
				expect(PHONE.test(phone)).toBe(true);
				expect(PHONE.test(phone, { strict: true })).toBe(false);
			}
		);

		test.each([
			'', '---', '23456789', '1191234567', '11234567890', '119123456789',
			'(20) 2345-6789', '(00) 91234-5678', '+55 (36) 91234-5678',
			'(11) 1234-5678', '(11) 6345-6789', '(11) 81234-5678',
			'+54 (11) 91234-5678', '+55 (11) 91234-56789'
		])('Should reject invalid number "%s" in both modes', phone => {
			expect(PHONE.test(phone)).toBe(false);
			expect(PHONE.test(phone, { strict: true })).toBe(false);
		});
	});

	describe('ddd', () => {
		test.each(['11', '(11) 2345-6789', '5511912345678', '+55 (11) 2345-6789'])(
			'Should extract the area code from %s',
			phone => expect(PHONE.ddd(phone)).toBe('11')
		);

		test.each(['', '1', '+55', '+55 (1', '23', '(52) 2345-6789', '+55 (90) 91234-5678'])(
			'Should return undefined for an incomplete or invalid DDD in "%s"',
			phone => expect(PHONE.ddd(phone)).toBeUndefined()
		);
	});

	describe('ddi', () => {
		test.each(['+55', '+55 (11) 2345-6789', '551123456789', '5511912345678'])(
			'Should recognize the Brazilian country code in %s',
			phone => expect(PHONE.ddi(phone)).toBe('55')
		);

		test.each(['', '+5', '55', '5523456789', '(55) 91234-5678', '+54 (11) 2345-6789'])(
			'Should return undefined without a Brazilian country code in "%s"',
			phone => expect(PHONE.ddi(phone)).toBeUndefined()
		);
	});

	describe('mask', () => {
		test.each([
			['', ''],
			['1', '(1'],
			['11', '(11)'],
			['112345', '(11) 2345'],
			['1123456', '(11) 2345-6'],
			['1191234', '(11) 91234'],
			['11912345', '(11) 91234-5'],
			['+55', '+55'],
			['+5511912345', '+55 (11) 91234-5'],
			['55912345678', '(55) 91234-5678'],
			['555523456789', '+55 (55) 2345-6789']
		])('Should mask "%s" as "%s"', (phone, expected) => {
			expect(PHONE.mask(phone)).toBe(expected);
			expect(PHONE.mask(expected)).toBe(expected);
		});
	});

	describe('unmask', () => {
		test('Should remove all non-digit characters', () => {
			expect(PHONE.unmask('Tel: +55 (11) 91234.5678')).toBe('5511912345678');
			expect(PHONE.unmask('()-')).toBe('');
		});
	});

	describe('region', () => {
		test.each([
			['SP', '11 12 13 14 15 16 17 18 19'],
			['RJ', '21 22 24'],
			['ES', '27 28'],
			['MG', '31 32 33 34 35 37 38'],
			['PR', '41 42 43 44 45 46'],
			['SC', '47 48 49'],
			['RS', '51 53 54 55'],
			['DF GO', '61'],
			['GO', '62 64'],
			['TO', '63'],
			['MT', '65 66'],
			['MS', '67'],
			['AC', '68'],
			['RO', '69'],
			['BA', '71 73 74 75 77'],
			['SE', '79'],
			['PE', '81 87'],
			['AL', '82'],
			['PB', '83'],
			['RN', '84'],
			['CE', '85 88'],
			['PI', '86 89'],
			['PA', '91 93 94'],
			['AM', '92 97'],
			['RR', '95'],
			['AP', '96'],
			['MA', '98 99']
		])('Should map all area codes serving %s', (state, codes) => {
			for (const code of codes.split(' ')) {
				expect(PHONE.region(code)).toBe(state);
			}
		});

		test.each([
			['11', 'SP'],
			['21 1234', 'RJ'],
			['(55) 2345-6789', 'RS'],
			['+55 (61) 91234-5678', 'DF GO'],
			['559923456789', 'MA']
		])('Should identify the region of %s by DDD', (phone, expected) => {
			expect(PHONE.region(phone)).toBe(expected);
		});

		test('Should require a valid masked number in strict mode', () => {
			expect(PHONE.region('+55 (11) 91234-5678', { strict: true })).toBe('SP');
			expect(PHONE.region('1123456789', { strict: true })).toBeUndefined();
			expect(PHONE.region('(11) 8345-6789', { strict: true })).toBeUndefined();
			expect(PHONE.region('11', { strict: true })).toBeUndefined();
		});

		test('Should return undefined for missing or unknown area codes', () => {
			expect(PHONE.region('')).toBeUndefined();
			expect(PHONE.region('(20) 2345-6789')).toBeUndefined();
		});
	});
});
