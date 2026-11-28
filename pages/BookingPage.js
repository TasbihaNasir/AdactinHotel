import { test } from '@playwright/test';
import { attachScreenshot } from '../utils/screenshot.js';
import Basepage from './BasePage.js';

class BookingPage extends Basepage{
    constructor(page){
        super(page);
        this.firstName=page.locator('#first_name');
        this.lastName=page.locator('#last_name');
        this.address=page.locator('#address');
        this.ccNum=page.locator('#cc_num');
        this.ccType=page.locator('#cc_type');
        this.ccMonth=page.locator('#cc_exp_month');
        this.ccYear=page.locator('#cc_exp_year');
        this.ccCvv=page.locator('#cc_cvv');
        this.bookNowBtn=page.locator('#book_now');
        this.CancelBtn=page.locator('#cancel');
    }

    async fillBookingForm(first,last,address,cc,type,month,year,cvv){

await test.step('Fill booking form', async() => {
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.address.fill(address);
        await this.ccNum.fill(cc);
        await this.ccType.selectOption(type);
        await this.ccMonth.selectOption(month);
        await this.ccYear.selectOption(year);
        await this.ccCvv.fill(cvv);
        await attachScreenshot(this.page, '10 - Booking form filled');

});

}

    async clickBookNow(){

await test.step('Click book now', async() => {
        await this.bookNowBtn.click();
        await attachScreenshot(this.page, '11 - Book now clicked');

});

}
}
export default BookingPage;
