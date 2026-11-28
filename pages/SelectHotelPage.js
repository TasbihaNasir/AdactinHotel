import { test } from '@playwright/test';
import { attachScreenshot } from '../utils/screenshot.js';
import { waitForPageLoad } from '../utils/waits.js';
import Basepage from './BasePage.js';

class SelectHotelPage extends Basepage{
    constructor(page){
        super(page);
        this.firstHotel=page.locator('#radiobutton_0');
        this.continueBtn=page.locator('#continue');
        this.cancelBtn=page.locator('#cancel');
    }

    async selectFirstHotel(){

await test.step('Pick first hotel', async() => {
        await this.firstHotel.click();
        await attachScreenshot(this.page, '08 - Hotel picked');

});

}

    async clickContinue(){

await test.step('Click continue', async() => {
        await this.continueBtn.click();
        await waitForPageLoad(this.page);
        await attachScreenshot(this.page, '09 - Continue clicked');

});

}
}
export default SelectHotelPage;
