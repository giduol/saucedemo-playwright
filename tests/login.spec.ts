import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('deve logar com usuário válido', async ({ page}, testInfo ) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('deve exibir erro com usuário bloqueado', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectError('locked out');
  });

  test('deve exibir erro com senha inválida', async () => {
    await loginPage.login('standard_user', 'senha_errada');
    await loginPage.expectError('do not match');
  });
});