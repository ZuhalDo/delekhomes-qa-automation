import { test, expect } from '../fixtures.js';
import HomePage from '../page_objects/HomePage.js';
import LoginPage from '../page_objects/LoginPage.js';
import DashBoardPage from '../page_objects/DashBoardPage.js';
import userCredentials from '../testData/userCredentials.json';

test.describe('Login', () => {
	test('Should log in with valid credentials', async ({ page }) => {
		const home = new HomePage(page);
		const login = new LoginPage(page);
		const dashBoard = new DashBoardPage(page);

		await page.goto('/');

		await home.clickLoginLink();
		await login.login(
			userCredentials.admin.email,
			userCredentials.admin.password
		);

		await expect(dashBoard.userFullName).toHaveText('Admin Adminuk');
		await expect(dashBoard.userRole).toHaveText('role: admin');
	});

	test('Should log out successfully', async ({ loggedInPage }) => {
		const dashBoard = new DashBoardPage(loggedInPage);
		const login = new LoginPage(loggedInPage);

		await dashBoard.clickLogoutLink();
		await expect(login.signInTitle).toBeVisible();
	});
});
