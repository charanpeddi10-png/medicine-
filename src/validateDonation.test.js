import { validateDonation } from './validateDonation';

// 15 January 2027 at 1 am local time. In India this is still 14 January in UTC,
// so these tests also catch mistakes that mix up local and UTC dates.
const today = new Date(2027, 0, 15, 1, 0);

const validDonation = {
  medicine: 'Paracetamol',
  expiry: '2027-01-16',
  quantity: '10',
  image: { name: 'photo.jpg' },
};

// Check a valid donation with only some fields changed.
function validate(changes) {
  return validateDonation({ ...validDonation, ...changes }, today);
}

test('a valid donation has no errors', () => {
  expect(validate({})).toEqual({});
});

test.each([
  ['yesterday', '2027-01-14'],
  ['today', '2027-01-15'],
])('rejects an expiry date of %s', (name, expiry) => {
  expect(validate({ expiry })).toEqual({
    expiry: 'The expiry date must be after today.',
  });
});

test('accepts an expiry date of tomorrow, even late at night', () => {
  const lateToday = new Date(2027, 0, 15, 23, 59);
  expect(validateDonation(validDonation, lateToday)).toEqual({});
});

test.each(['0', '-1', '1.5'])('rejects a quantity of %s', (quantity) => {
  expect(validate({ quantity })).toEqual({
    quantity: 'The quantity must be a whole number of at least 1.',
  });
});

test('accepts a quantity of 1', () => {
  expect(validate({ quantity: '1' })).toEqual({});
});

test('asks for every empty field', () => {
  expect(
    validate({ medicine: ' ', expiry: '', quantity: '', image: null })
  ).toEqual({
    medicine: 'Enter the medicine name.',
    expiry: 'Enter the expiry date.',
    quantity: 'Enter the quantity.',
    image: 'Add a photo of the medicine.',
  });
});
