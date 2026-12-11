class FeaturedListingPage {
	constructor(page){
		this.page = page;

		this.listingCards = page.locator('.MuiCard-root');
		this.title = page.locator('.MuiTypography-h5').first();
		this.price = page.getByText('Price:').first();
		this.city = page.getByText('City:').first();
		this.sqft = page.getByText('Sqft:').first();
		this.bedrooms = page.getByText('Bedrooms:').first();
		this.garage = page.getByText('Garage:').first();
		this.bathrooms = page.getByText('Bathrooms:').first();
		this.moreInfoButton = page.getByRole('link', { name: 'More Info' }).first();
	}

	async getRandomListing(){
		const count = await this.listingCards.count();
		const randomIndex = Math.floor(Math.random() * count);
		return this.listingCards.nth(randomIndex);
	}

	async getTitle(){
		return await this.title.textContent();
	}

	async clickMoreInfo(){
		await this.moreInfoButton.click();
	}

	async getCity(){
		return (await this.city.textContent()).replace('City:', '').trim();
	}

	removeNonNumericCharacters(text){
		return text.replace(/[^0-9]/g, '');
	}

	async getPrice(listing){
		const price = await listing.locator('.MuiBox-root').first().textContent();
		return Number(this.removeNonNumericCharacters(price));
	}

	async getGarage(){
		const garage = await this.garage.textContent();
		return Number(this.removeNonNumericCharacters(garage));
	}

	async getBathroom(){
		const bathroom = await this.bathrooms.textContent();
		return Number(this.removeNonNumericCharacters(bathroom));
	}

	async getBedroom(){
		const bedroom = await this.bedrooms.textContent();
		return Number(this.removeNonNumericCharacters(bedroom));
	}

	async getSqft(){
		const sqft = await this.sqft.textContent();
		return Number(this.removeNonNumericCharacters(sqft));
	}
}
export default FeaturedListingPage;
