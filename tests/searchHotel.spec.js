import { test, expect } from '../fixture/testSetup.js';
import loginData from '../testdata/loginData.json';
import SearchData from '../testdata/SearchData.json';
import LoginPage from '../pages/LoginPage.js';
import SearchHotelPage from '../pages/SearchHotelPage.js';
import { attachScreenshot } from '../utils/screenshot.js';

test.describe('Search Hotel', ()=>{

test.beforeEach(async({page})=>{
    const login = new LoginPage(page);
    await login.login(loginData.ValidUser[0].username, loginData.ValidUser[0].password);
});

SearchData.ValidSearch.forEach((data) => {
    test(`Search hotel in ${data.location}`, async({page}) => {
        const search = new SearchHotelPage(page);

        await test.step('Search for a hotel', async() => {
            await search.fillSearchForm(data.location, data.hotel, data.roomType, data.rooms, data.checkIn, data.checkOut, data.adults, data.children);
            await search.clickSearch();
        });

        await test.step('Check hotel list opens', async() => {
            await expect(page).toHaveTitle(new RegExp(data.ExpectedTitle));
            await expect(page).toHaveURL(/SelectHotel.php/);
            await attachScreenshot(page, '07 - Hotel list verified');
        });
    });
});

test('Reset search form', async({page}) => {
    const search = new SearchHotelPage(page);
    const s = SearchData.ValidSearch[0];

    await test.step('Fill form and reset', async() => {
        await search.fillSearchForm(s.location, s.hotel, s.roomType, s.rooms, s.checkIn, s.checkOut, s.adults, s.children);
        await search.clickReset();
    });

    await test.step('Check form is empty', async() => {
        await expect(search.location).toHaveValue('');
        await expect(search.hotel).toHaveValue('');
        await expect(page).toHaveURL(/SearchHotel.php/);
        await attachScreenshot(page, '07 - Reset verified');
    });
});

SearchData.InvalidSearch.forEach((data) => {
    test(`Search hotel ${data.case}`, async({page}) => {
        const search = new SearchHotelPage(page);

        await test.step('Search with wrong details', async() => {
            await search.fillSearchForm(data.location, data.hotel, data.roomType, data.rooms, data.checkIn, data.checkOut, data.adults, data.children);
            await search.clickSearch();
        });

        await test.step('Check error message', async() => {
            await expect(page.locator('body')).toContainText(data.ExpectedMsg);
            await expect(page).toHaveURL(/SearchHotel.php/);
            await attachScreenshot(page, '07 - Error message verified');
        });
    });
});

});
