import { test } from '@playwright/test';

export async function attachScreenshot(page, name){
    await test.info().attach(name, {
        body: await page.screenshot(),
        contentType: 'image/png',
    });

}

export async function AfterEachScreenshot(page, testInfo){
   await testInfo.attach('final screenshot', {
    body: await page.screenshot(),
    contentType: 'image/png',
   });
   if(testInfo.status !== testInfo.expectedStatus){
   await testInfo.attach('failure screenshot', {
    body: await page.screenshot(),
    contentType: 'image/png',
   });
    
   }
}
