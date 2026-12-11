class DashBoardPage {
	constructor(page) {
		this.page = page;
		this.userFullName = page.locator('h6.MuiTypography-subtitle2');
		this.userRole = page.locator('a p.MuiTypography-body2');
		this.logoutMenuLink = page.locator('button.css-w5qhhs');
		this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
	}

	async clickLogoutLink(){
		await this.logoutMenuLink.click();
		await this.logoutLink.click();
	}
};
export default DashBoardPage;
