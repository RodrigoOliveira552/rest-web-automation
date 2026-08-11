export class RegisterPage {
  constructor(page) {
    this.page = page;
    
    this.nameInput = page.getByTestId('nome');
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.adminCheckbox = page.getByTestId('checkbox');
    this.registerButton = page.getByTestId('cadastrar');
    
    this.nameError = page.getByText('Nome é obrigatório');
    this.emailError = page.getByText('Email é obrigatório');
    this.passwordError = page.getByText('Password é obrigatório');
    this.invalidEmailError = page.getByText('Email deve ser um email válido');
  }

  async navigateToRegister() {
    await this.page.goto('/login');
    await this.page.getByText('Não é cadastrado?Cadastre-se').click();
  }

  async submitRegistrationForm(name, email, password, isAdmin = false) {
    if (name) await this.nameInput.fill(name);
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);

    if (isAdmin) {
      await this.adminCheckbox.check();
    } else {
      if (await this.adminCheckbox.isChecked()) {
        await this.adminCheckbox.uncheck();
      }
    }

    await this.registerButton.click();
  }
}