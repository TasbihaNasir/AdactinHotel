import { test, expect } from '@playwright/test';
import apiData from '../testdata/apiData.json';

test.describe('Adactin API', ()=>{

test('GET login page API test', async ({request})=>{
    const data = apiData.LoginPage;
    const start = Date.now();
    const response = await request.get(apiData.baseURL + data.endpoint);
    const time = Date.now() - start;
    const responseBody = await response.text();
    console.log(`Response time: ${time} ms`);
    expect(response.status()).toBe(data.ExpectedStatus);
    expect(response.headers()['content-type']).toContain(data.ExpectedHeader);
    expect(time).toBeLessThan(data.MaxTime);
    expect(responseBody).toContain(data.ExpectedText);
});

test('POST valid login API test', async ({request})=>{
    const data = apiData.ValidLogin;
    const response = await request.post(apiData.baseURL + data.endpoint, {
        form: data.payload
    });
    const responseBody = await response.text();
    console.log(`Redirected to: ${response.url()}`);
    expect(response.status()).toBe(data.ExpectedStatus);
    expect(response.url()).toContain(data.ExpectedURL);
    expect(responseBody).toContain(data.ExpectedText);
});

test('POST invalid login API test', async ({request})=>{
    const data = apiData.InvalidLogin;
    const response = await request.post(apiData.baseURL + data.endpoint, {
        form: data.payload
    });
    const responseBody = await response.text();
    expect(response.status()).toBe(data.ExpectedStatus);
    expect(responseBody).toContain(data.ExpectedText);
});

test('GET search page without login API test', async ({request})=>{
    const data = apiData.WithoutLogin;
    const response = await request.get(apiData.baseURL + data.endpoint);
    const responseBody = await response.text();
    console.log(`Redirected to: ${response.url()}`);
    expect(response.status()).toBe(data.ExpectedStatus);
    expect(response.url()).toContain(data.ExpectedURL);
    expect(responseBody).toContain(data.ExpectedText);
});

test('PUT and DELETE are not supported API test', async ({request})=>{
    const data = apiData.PutDelete;
    const putResponse = await request.put(apiData.baseURL + data.endpoint, {
        data: data.payload
    });
    const deleteResponse = await request.delete(apiData.baseURL + data.endpoint);
    expect(putResponse.status()).toBe(data.ExpectedStatus);
    expect(await putResponse.text()).toContain(data.ExpectedText);
    expect(deleteResponse.status()).toBe(data.ExpectedStatus);
    expect(await deleteResponse.text()).toContain(data.ExpectedText);
});

});
