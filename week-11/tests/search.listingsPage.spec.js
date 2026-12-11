import { test, expect } from '../fixtures.js';
import SearchComponent from '../page_objects/components/SearchComponent.js';
import FeaturedListingDetailsPage from '../page_objects/FeaturedListingDetailsPage.js';
import FeaturedListingPage from '../page_objects/FeaturedListingPage.js';

test.describe('Search functionality testing for Featured Listings Page', () =>{
	let featuredListingPage;
	let featuredListingDetailsPage;
	let searchComponent;

	test.beforeEach('Before each to create pages and open dark mode', async ({ page }) =>{
		featuredListingPage = new FeaturedListingPage(page);
		searchComponent = new SearchComponent(page);
		featuredListingDetailsPage = new FeaturedListingDetailsPage(page);

		await page.goto('/featured-listings');
		await searchComponent.enableDarkMode();
		await expect(searchComponent.darkModeCheckbox).toBeChecked();
	});

	test('Should search by title', async ({ listing }) =>{
		await searchComponent.searchByTitle(listing.title);
		await expect(featuredListingPage.title).toHaveText(listing.title);
	});

	test('Should search by bedrooms', async ({ listing }) =>{
		await searchComponent.searchByBedrooms(listing.bedrooms);
		const actualBedroom = await featuredListingPage.getBedroom();

		expect(actualBedroom).toBeGreaterThanOrEqual(Number(listing.bedrooms));
	});

	test('Should search by city', async ({ listing }) =>{
		await searchComponent.searchByCity(listing.city);

		await expect(featuredListingPage.city).toContainText(listing.city);
		const cardTitle = await featuredListingPage.getTitle();
		const firstListing = featuredListingPage.listingCards.first();

		const cardPrice = await featuredListingPage.getPrice(firstListing);
		const cardBedroom = await featuredListingPage.getBedroom();
		const cardBathroom = await featuredListingPage.getBathroom();
		const cardGarage = await featuredListingPage.getGarage();
		const cardSqft = await featuredListingPage.getSqft();

		await featuredListingPage.clickMoreInfo();

		expect(await featuredListingDetailsPage.getTitle()).toEqual(cardTitle);
		expect(await featuredListingDetailsPage.getPrice()).toEqual(cardPrice);
		expect(await featuredListingDetailsPage.getBedroom()).toEqual(cardBedroom);
		expect(await featuredListingDetailsPage.getBathroom()).toEqual(cardBathroom);
		expect(await featuredListingDetailsPage.getGarage()).toEqual(cardGarage);
		expect(await featuredListingDetailsPage.getSqft()).toEqual(cardSqft);
	});

	test('Should search by price', async ({ listing }) =>{
		const price = Number(listing.price);
		const priceRange = 50000;

		await searchComponent.setPriceRange(price - priceRange, price + priceRange);

		const randomListing = await featuredListingPage.getRandomListing();
		const actualPrice = await featuredListingPage.getPrice(randomListing);

		expect(actualPrice).toBeGreaterThanOrEqual(price - 50000);
		expect(actualPrice).toBeLessThanOrEqual(price + 50000);
	});
});
