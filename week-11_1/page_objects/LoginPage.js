class LoginPage {
	constructor(page) {
		this.page = page;
		this.emailInput = page.getByLabel('Email Address');
		this.passwordInput = page.getByLabel('Password');
		this.loginButton = page.getByRole('button', { name: 'Login' });
		this.signInTitle = page.getByText('Sign in to Delek Homes');
	}

	async login(email, password) {
		await this.emailInput.fill(email);
		await this.passwordInput.fill(password);
		await this.loginButton.click();
	};
};
export default LoginPage;
