import { test, expect } from '../fixture/testSetup.js';
import loginData from '../testdata/loginData.json';
import LoginPage from '../pages/LoginPage.js';
import { attachScreenshot } from '../utils/screenshot.js';

test.describe('Login', ()=>{

loginData.ValidUser.forEach((data) => {
    test(`Successful login with valid credentials ${data.username}`, async({page}) => {
        const login = new LoginPage(page);

        await test.step('Log in', async() => {
            await login.login(data.username, data.password);
        });

        await test.step('Check welcome message', async() => {
            await expect(page).toHaveTitle(/Search Hotel/);
            await expect(page).toHaveURL(/SearchHotel.php/);
            await expect(login.message.first()).toContainText(data.ExpectedMsg);
            await attachScreenshot(page, '04 - Welcome message verified');
        });
    });
});

loginData.InvalidUser.forEach((data) => {
    test(`Login with invalid credentials ${data.username} / ${data.password}`, async({page}) => {
        const login = new LoginPage(page);

        await test.step('Log in with wrong details', async() => {
            await login.login(data.username, data.password);
        });

        await test.step('Check error message', async() => {
            await expect(login.errorMsg).toContainText(data.ExpectedMsg);
            await expect(login.loginButton).toBeEnabled();
            await expect(page).not.toHaveURL(/SearchHotel.php/);
            await attachScreenshot(page, '04 - Error message verified');
        });
    });
});

test('Open search page without logging in', async({page}) => {
    const login = new LoginPage(page);

    await test.step('Open search page directly', async() => {
        await page.goto('https://adactinhotelapp.com/SearchHotel.php');
    });

    await test.step('Check login page is shown', async() => {
        await expect(login.username).toBeVisible();
        await expect(page).not.toHaveURL(/SearchHotel.php/);
        await attachScreenshot(page, '04 - Login page verified');
    });
});

});
