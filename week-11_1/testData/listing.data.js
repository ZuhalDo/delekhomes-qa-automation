import { faker } from '@faker-js/faker';

export function generateListingData() {
	return {
		lotSize: faker.number.int({ min: 1000, max: 10000 }),
		sqft: faker.number.int({ min: 1000, max: 5000 }),
		garage: faker.number.int({ min: 1, max: 3 }),
		bathrooms: faker.number.int({ min: 1, max: 4 }),
		bedrooms: faker.number.int({ min: 1, max: 5 }),
		price: faker.number.int({ min: 500000, max: 1000000 }),
		zipCode: 75252,
		state: 'TX',
		city: faker.location.city(),
		address: faker.location.streetAddress(),
		description: faker.lorem.paragraph(),
		title: `Some random house ${faker.number.int({ min: 1000, max: 10000 })}`,
		isPublished: true
	};
}
