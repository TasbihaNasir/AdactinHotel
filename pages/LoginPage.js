import { test } from '@playwright/test';
import { attachScreenshot } from '../utils/screenshot.js';
import { waitForPageLoad } from '../utils/waits.js';
import Basepage from './BasePage.js';

class LoginPage extends Basepage{
     constructor(page){
        super(page);
        this.username=page.locator('#username');
        this.password=page.locator('#password');
        this.loginButton=page.locator('#login');
        this.message=page.locator('.welcome_menu');
        this.errorMsg=page.locator('.auth_error');

    }

    async login(username,password){

await test.step('Enter username', async() => {
  await this.username.fill(username);
  await attachScreenshot(this.page, '01 - Username entered');

});

await test.step('Enter password', async() => {
  await this.password.fill(password);
  await attachScreenshot(this.page, '02 - Password entered');

});

await test.step('Click login', async()=>{
await this.loginButton.click();
await waitForPageLoad(this.page);
await attachScreenshot(this.page, '03 - Login clicked');

});

}}
export default LoginPage;
