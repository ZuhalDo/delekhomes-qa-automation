class FeaturedListingDetailsPage{
	constructor(page){
		this.page = page;

		this.title = page.locator('.MuiTypography-h3');
		this.price = page.getByText('Asking Price:');
		this.sqft = page.getByText('Square Feet:');
		this.bedrooms = page.getByText('Bedrooms:');
		this.garage = page.getByText('Garage:');
		this.bathrooms = page.getByText('Bathrooms:');
	}

	async getTitle(){
		await this.title.waitFor({ state: 'visible' });
		return await this.title.textContent();
	}

	async getNumericValue(locator){
		const text = await locator.textContent();
		const value = (text?.replace(/[^0-9]/g, ''));

		if (!value || !Number.isFinite(Number(value))) {
			throw new Error(`Invalid numeric value: "${text}"`);
		}

		return Number(value);
	}

	async getPrice(){
		return this.getNumericValue(this.price);
	}

	async getBedroom(){
		return this.getNumericValue(this.bedrooms);
	}

	async getBathroom(){
		return this.getNumericValue(this.bathrooms);
	}

	async getGarage(){
		return this.getNumericValue(this.garage);
	}

	async getSqft(){
		return this.getNumericValue(this.sqft);
	}
}
export default FeaturedListingDetailsPage;
