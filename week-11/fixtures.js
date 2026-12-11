import { test as base, expect } from '@playwright/test';
import UserApi from './api/user.api.js';
import userCredentials from './testData/userCredentials.json';
import ListingApi from './api/listing.api.js';
import { generateListingData } from './testData/listing.data.js';

export const test = base.extend({

	accessToken: async ({ request }, use) => {
		const userApi = new UserApi(request);

		const accessToken = await userApi.login(
			userCredentials.admin.email,
			userCredentials.admin.password
		);

		await use(accessToken);
	},

	loggedInPage: async ({ page, accessToken }, use) => {
		await page.goto('/');

		await page.evaluate((token) => {
			localStorage.setItem('accessToken', token);
		}, accessToken);

		await page.goto('/dashboard/user/profile');

		await use(page);
	},

	listing: async ({ request, accessToken }, use) => {
		const listingApi = new ListingApi(request, accessToken);

		const listindData = generateListingData();
		const listing = await listingApi.createListing(listindData);

		await use(listing);

		await listingApi.deleteListing(listing.id);
	}
});

export { expect };
