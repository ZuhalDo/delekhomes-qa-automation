class SearchComponent{
	constructor(page){
		this.page = page;
		this.darkModeCheckbox = page.getByRole('checkbox');
		this.searchInput = page.getByLabel('Search');
		this.searchButton = page.getByRole('button', { name: 'Start Search' });
		this.bedroomsDropdown = page.getByLabel('Bedrooms');
		this.cityInput = page.getByLabel('City');
		this.minPriceThumb = page.locator('input[type="range"]').nth(0);
		this.maxPriceThumb = page.locator('input[type="range"]').nth(1);
	}

	async enableDarkMode(){
		if (!(await this.darkModeCheckbox.isChecked())) {
			await this.darkModeCheckbox.check();
		}
	}

	async searchByTitle(title){
		await this.searchInput.fill(title);
		await this.searchButton.click();
	}

	async searchByBedrooms(bedrooms){
		await this.bedroomsDropdown.click();
		await this.page.getByRole('option', { name: `${bedrooms}+` }).click();
		await this.searchButton.click();
	}

	async searchByCity(city){
		await this.cityInput.fill(city);
		await this.searchButton.click();
	}

	async setPriceRange(minPrice, maxPrice){
		await this.minPriceThumb.fill(String(minPrice));
		await this.maxPriceThumb.fill(String(maxPrice));
		await this.searchButton.click();
	}
}
export default SearchComponent;
