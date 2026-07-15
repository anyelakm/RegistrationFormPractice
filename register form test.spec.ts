import { test, expect } from '@playwright/test';
//aqui se importa el archivo del page object model
import { RegisterPage} from './registrationForm';


test('negative test only name', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Lucas')
  await registerPage.fillEmail('')
  await registerPage.fillPassword('')
  await registerPage.fillEdad('')
  await registerPage.clickonRegister()
  await expect (page.getByText('El email es obligatorio')).toBeVisible()
  await expect (page.getByText('La contraseña es obligatoria')).toBeVisible()
  await expect (page.getByText('La edad es obligatoria')).toBeVisible()

});


test('negative test with no name', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('')
  await registerPage.fillEmail('juan@mail.com')
  await registerPage.fillPassword('123456789')
  await registerPage.fillEdad('30')
  await registerPage.clickonRegister()
  await expect (page.getByText('El nombre es obligatorio')).toBeVisible()

});
test('testing fullname', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Juan')
  await registerPage.fillEmail('juan2@mail.com')
  await registerPage.fillPassword('12345687')
  await registerPage.fillEdad('30')
  await registerPage.clickonRegister()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
});

test('testing fullname 1 character', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('L')
  await registerPage.fillEmail('analuc@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('El nombre debe tener entre 2 y 50 caracteres')).toBeVisible()
  await page.pause()
});

test('testing fullname 2 characters', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('La')
  await registerPage.fillEmail('analuz@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  //await page.pause()
});



test('testing fullname 15 characters', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Maximilianooo')
  await registerPage.fillEmail('ani@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  //await page.pause()
});

test('testing fullname 50 characters', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv')
  await registerPage.fillEmail('ami@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  //await page.pause()
});


test('negative-testing fullname 51 characters', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvL')
  await registerPage.fillEmail('lucia@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('El nombre debe tener entre 2 y 50 caracteres')).toBeVisible()
  //await page.pause()
});


test('negative- testing fullname 52 characters', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvLj')
  await registerPage.fillEmail('luciam@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('El nombre debe tener entre 2 y 50 caracteres')).toBeVisible()
  //await page.pause()
});


test('negative- testing email', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user@')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('El email no tiene un formato válido')).toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).not.toBeVisible()

  //await page.pause()
});


test('second negative- testing email', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('El email no tiene un formato válido')).toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).not.toBeVisible()
  });


  test('positive- testing email', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user1@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('El email no tiene un formato válido')).not.toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  });


  test('positive- testing email already used', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user1@mail.com')
  await registerPage.fillPassword('12234568')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('Este email ya está registrado')).toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).not.toBeVisible()
  });

  //contraseña
  // 
  test('negative- testing password', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user2@mail.com')
  await registerPage.fillPassword('1234567')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña debe tener al menos 8 caracteres')).toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).not.toBeVisible()
  });


  test('testing password 8 chars', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user3@mail.com')
  await registerPage.fillPassword('12345678')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña debe tener al menos 8 caracteres')).not.toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  });


  test('testing password 9 chars', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user4@mail.com')
  await registerPage.fillPassword('12345678')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña debe tener al menos 8 caracteres')).not.toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  });


  test('testing password 20 chars', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user5@mail.com')
  await registerPage.fillPassword('AbcDefGhijKlmNopQrsT')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña debe tener al menos 8 caracteres')).not.toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  });

  test('testing password 63 chars', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user6@mail.com')
  await registerPage.fillPassword('AbcDefGhijKlmNopQrsTuvwXyz1234567890ABCDEFGHIJKLMnopqrstuvwXY')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña debe tener al menos 8 caracteres')).not.toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  });

  test('testing password 64 chars', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user7@mail.com')
  await registerPage.fillPassword('AbcDefGhijKlmNopQrsTuvwXyz1234567890ABCDEFGHIJKLMnopqrstuvwXYJ')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña debe tener al menos 8 caracteres')).not.toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible()
  });


  test('negative testing password 65 chars', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/registro')
  
  const registerPage = new RegisterPage(page)
  await registerPage.fillfullName('Usuario')
  await registerPage.fillEmail('user7@mail.com')
  await registerPage.fillPassword('AbcDefGhijKlmNopQrsTuvwXyz1234567890ABCDEFGHIJKLMnopqrstuvwXYJm')
  await registerPage.fillEdad('25')
  await registerPage.clickonRegister()
  await expect (page.getByText('La contraseña no debe tener mas de 64 caracteres')).toBeVisible()
  await expect (page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).not.toBeVisible()
  });
