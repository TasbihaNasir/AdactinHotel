import { test } from '@playwright/test';
import { attachScreenshot } from '../utils/screenshot.js';
import { waitForPageLoad, waitForElement } from '../utils/waits.js';
import Basepage from './BasePage.js';

class ConfirmationPage extends Basepage{
    constructor(page){
        super(page);
        this.orderNo=page.locator('#order_no');
        this.itineraryBtn=page.locator('#my_itinerary');
        this.logoutBtn=page.locator('#logout');
    }

    async waitForOrderNo(){

await test.step('Wait for order number', async() => {
        await waitForElement(this.orderNo);
        await attachScreenshot(this.page, '12 - Order number shown');

});

}

    async clickItinerary(){

await test.step('Click my itinerary', async() => {
        await this.itineraryBtn.click();
        await waitForPageLoad(this.page);
        await attachScreenshot(this.page, '13 - My itinerary clicked');

});

}

    async clickLogout(){

await test.step('Click logout', async() => {
        await this.logoutBtn.click();
        await waitForPageLoad(this.page);
        await attachScreenshot(this.page, '13 - Logout clicked');

});

}
}
export default ConfirmationPage;
