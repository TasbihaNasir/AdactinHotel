import { test, expect } from '../fixture/testSetup.js';
import loginData from '../testdata/loginData.json';
import SearchData from '../testdata/SearchData.json';
import bookingData from '../testdata/bookingData.json';
import LoginPage from '../pages/LoginPage.js';
import SearchHotelPage from '../pages/SearchHotelPage.js';
import SelectHotelPage from '../pages/SelectHotelPage.js';
import BookingPage from '../pages/BookingPage.js';
import { attachScreenshot } from '../utils/screenshot.js';

test.describe('Book Hotel', ()=>{

test.beforeEach(async({page})=>{
    const login = new LoginPage(page);
    const search = new SearchHotelPage(page);
    const s = SearchData.ValidSearch[0];
    await login.login(loginData.ValidUser[0].username, loginData.ValidUser[0].password);
    await search.fillSearchForm(s.location, s.hotel, s.roomType, s.rooms, s.checkIn, s.checkOut, s.adults, s.children);
    await search.clickSearch();
});

test('Continue without selecting a hotel', async({page}) => {
    const select = new SelectHotelPage(page);

    await test.step('Click continue without a hotel', async() => {
        await select.clickContinue();
    });

    await test.step('Check error message', async() => {
        await expect(page.locator('body')).toContainText('Please Select a Hotel');
        await expect(page).toHaveURL(/SelectHotel.php/);
        await attachScreenshot(page, '12 - Error message verified');
    });
});

bookingData.ValidBooking.forEach((data) => {
    test(`Book a hotel for ${data.first} ${data.last}`, async({page}) => {
        const select = new SelectHotelPage(page);
        const book = new BookingPage(page);

        await test.step('Pick a hotel', async() => {
            await select.selectFirstHotel();
            await select.clickContinue();
        });

        await test.step('Fill details and book', async() => {
            await book.fillBookingForm(data.first, data.last, data.address, data.cc, data.type, data.month, data.year, data.cvv);
            await book.clickBookNow();
        });

        await test.step('Check booking is confirmed', async() => {
            await expect(page).toHaveURL(/BookingConfirm.php/, { timeout: 20000 });
            await expect(page).toHaveTitle(/Booking Confirmation/);
            await attachScreenshot(page, '12 - Booking confirmed');
        });
    });
});

bookingData.InvalidBooking.forEach((data) => {
    test(`Book a hotel ${data.case}`, async({page}) => {
        const select = new SelectHotelPage(page);
        const book = new BookingPage(page);

        await test.step('Pick a hotel', async() => {
            await select.selectFirstHotel();
            await select.clickContinue();
        });

        await test.step('Book with wrong details', async() => {
            await book.fillBookingForm(data.first, data.last, data.address, data.cc, data.type, data.month, data.year, data.cvv);
            await book.clickBookNow();
        });

        await test.step('Check error message', async() => {
            await expect(page.locator('body')).toContainText(data.ExpectedMsg);
            await expect(page).toHaveTitle(/Book A Hotel/);
            await attachScreenshot(page, '12 - Error message verified');
        });
    });
});

});
