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

test.describe('Booking Confirmation', ()=>{

test.beforeEach(async({page})=>{
    const login = new LoginPage(page);
    const search = new SearchHotelPage(page);
    const select = new SelectHotelPage(page);
    const book = new BookingPage(page);
    const s = SearchData.ValidSearch[0];
    const d = bookingData.ValidBooking[0];
    await login.login(loginData.ValidUser[0].username, loginData.ValidUser[0].password);
    await search.fillSearchForm(s.location, s.hotel, s.roomType, s.rooms, s.checkIn, s.checkOut, s.adults, s.children);
    await search.clickSearch();
    await select.selectFirstHotel();
    await select.clickContinue();
    await book.fillBookingForm(d.first, d.last, d.address, d.cc, d.type, d.month, d.year, d.cvv);
    await book.clickBookNow();
    const confirm = new ConfirmationPage(page);
    await confirm.waitForOrderNo();
});

test('Order number is shown after booking', async({page}) => {
    const confirm = new ConfirmationPage(page);

    await test.step('Check order number', async() => {
        await expect(confirm.orderNo).not.toHaveValue('', {timeout: 20000});
        await expect(page.locator('body')).toContainText('Booking Confirmation');
        await expect(confirm.itineraryBtn).toBeEnabled();
        await attachScreenshot(page, '14 - Order number verified');
    });
});

test('Log out after booking', async({page}) => {
    const confirm = new ConfirmationPage(page);

    await test.step('Log out', async() => {
        await expect(confirm.orderNo).not.toHaveValue('', {timeout: 20000});
        await confirm.clickLogout();
    });

    await test.step('Check logout message', async() => {
        await expect(page).toHaveURL(/Logout.php/);
        await expect(page.locator('body')).toContainText('You have successfully logged out');
        await attachScreenshot(page, '14 - Logout verified');
    });
});

});
