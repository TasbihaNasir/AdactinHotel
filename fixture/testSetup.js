import { test as base } from '@playwright/test';
import { AfterEachScreenshot } from '../utils/screenshot.js';
import Basepage from '../pages/BasePage.js';

const APP_URL='https://adactinhotelapp.com/';
export const test=base.extend({
    pageSetup:[
        async ({page}, use)=>{
            const basePage = new Basepage(page);
            await basePage.navigate(APP_URL);
            await use();
        },
        {auto:true},
    ],

});

test.beforeAll(async()=>{
    console.log('Test run started');
});

test.beforeEach(async({}, testInfo)=>{
    console.log(`Starting: ${testInfo.title}`);
});

test.afterEach(async({page}, testInfo)=>{
    await AfterEachScreenshot(page, testInfo);
    console.log(`Finished: ${testInfo.title} - ${testInfo.status}`);
});

test.afterAll(async()=>{
    console.log('Test run finished');
});

export {expect} from '@playwright/test';
