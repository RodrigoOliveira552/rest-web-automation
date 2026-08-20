export class LoginPage {
  constructor(page) {
    this.page = page;
    
    this.heading = page.getByRole('heading', { name: 'Login' });
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('senha');
    this.loginButton = page.getByTestId('entrar');
    
    this.emailError = page.getByText('Email é obrigatório');
    this.passwordError = page.getByText('Password é obrigatório');
    this.invalidCredentialsError = page.getByText('Email e/ou senha inválidos');
  }

  async navigateToLogin() {
    await this.page.goto('/login');
  }

  async submitLogin(email, password) {
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}