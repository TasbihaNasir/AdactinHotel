export async function waitForPageLoad(page){
    await page.waitForLoadState();
}

export async function waitForElement(locator){
    await locator.waitFor({ state: 'visible' });
}
