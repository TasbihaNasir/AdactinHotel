import { test } from '@playwright/test';
import { attachScreenshot } from '../utils/screenshot.js';
import { waitForPageLoad } from '../utils/waits.js';
import Basepage from './BasePage.js';

class SearchHotelPage extends Basepage{
    constructor(page){
        super(page);
        this.location=page.locator('#location');
        this.hotel=page.locator('#hotels');
        this.roomtype=page.locator('#room_type');
        this.no_of_rooms=page.locator('#room_nos');
        this.CheckInDate=page.locator('#datepick_in');
        this.CheckOutDate=page.locator('#datepick_out');
        this.AdultsPerRoom=page.locator('#adult_room');
        this.ChildernPerRoom=page.locator('#child_room');
        this.SearchBtn=page.locator('#Submit');
        this.ResetBtn=page.locator('#Reset');

    }

    async fillSearchForm(location,hotel,roomtype,NoOfRoom,CheckIn,CheckOut,Adults,Childern){

await test.step('Fill search form', async() => {
        await this.location.selectOption(location);
        await this.hotel.selectOption(hotel);
        await this.roomtype.selectOption(roomtype);
        await this.no_of_rooms.selectOption(NoOfRoom);
        await this.CheckInDate.fill(CheckIn);
        await this.CheckOutDate.fill(CheckOut);
        await this.AdultsPerRoom.selectOption(Adults);
        await this.ChildernPerRoom.selectOption(Childern);
        await attachScreenshot(this.page, '05 - Search form filled');

});

}

    async clickSearch(){

await test.step('Click search', async() => {
        await this.SearchBtn.click();
        await waitForPageLoad(this.page);
        await attachScreenshot(this.page, '06 - Search clicked');

});

}

    async clickReset(){

await test.step('Click reset', async() => {
        await this.ResetBtn.click();
        await attachScreenshot(this.page, '06 - Reset clicked');

});

}
}
export default SearchHotelPage;
