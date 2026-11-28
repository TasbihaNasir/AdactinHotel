import { test, expect } from '../fixture/testSetup.js';
import loginData from '../testdata/loginData.json';
import SearchData from '../testdata/SearchData.json';
import bookingData from '../testdata/bookingData.json';
import LoginPage from '../pages/LoginPage.js';
import SearchHotelPage from '../pages/SearchHotelPage.js';
import SelectHotelPage from '../pages/SelectHotelPage.js';
import BookingPage from '../pages/BookingPage.js';
import ConfirmationPage from '../pages/ConfirmationPage.js';
import { attachScreenshot } from '../utils/screenshot.js';

test.describe('End to End', ()=>{

test('Book a hotel from login to logout', async({page}) => {
    const login = new LoginPage(page);
    const search = new SearchHotelPage(page);
    const select = new SelectHotelPage(page);
    const book = new BookingPage(page);
    const confirm = new ConfirmationPage(page);
    const s = SearchData.ValidSearch[0];
    const d = bookingData.ValidBooking[0];

    await test.step('Log in', async() => {
        await login.login(loginData.ValidUser[0].username, loginData.ValidUser[0].password);
        await expect(page).toHaveTitle(/Search Hotel/);
    });

    await test.step('Search hotel', async() => {
        await search.fillSearchForm(s.location, s.hotel, s.roomType, s.rooms, s.checkIn, s.checkOut, s.adults, s.children);
        await search.clickSearch();
        await expect(page).toHaveTitle(/Select Hotel/);
    });

    await test.step('Pick a hotel', async() => {
        await select.selectFirstHotel();
        await select.clickContinue();
        await expect(page).toHaveTitle(/Book A Hotel/);
    });

    await test.step('Book the hotel', async() => {
        await book.fillBookingForm(d.first, d.last, d.address, d.cc, d.type, d.month, d.year, d.cvv);
        await book.clickBookNow();
        await confirm.waitForOrderNo();
        await expect(confirm.orderNo).not.toHaveValue('', {timeout: 20000});
    });

    await test.step('Log out', async() => {
        await confirm.clickLogout();
        await expect(page.locator('body')).toContainText('You have successfully logged out');
        await attachScreenshot(page, '14 - Logout verified');
    });
});

});
