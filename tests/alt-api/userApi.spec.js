import { test, expect } from '@playwright/test';
import apiData from '../../testdata/userApiData.json';

test.describe('User API', ()=>{

test('Get All Users API Test', async ({request})=>{
    const start = Date.now();
    const response = await request.get(apiData.baseURL + apiData.GetUsers.endpoint);
    const time = Date.now() - start;
    const responseBody = await response.json();
    expect(response.status()).toBe(apiData.GetUsers.ExpectedStatus);
    expect(response.headers()['content-type']).toContain(apiData.GetUsers.ExpectedHeader);
    expect(time).toBeLessThan(apiData.GetUsers.MaxTime);
    expect(responseBody.data.length).toBeGreaterThan(0);
    expect(responseBody.data[0]).toMatchObject({
        _id: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
        fullname: expect.any(String)
    });
});

test('Create User API Test', async ({request})=>{
    const id = Date.now();
    const user = apiData.User;
    const response = await request.post(apiData.baseURL + apiData.Register.endpoint, {
        data: {
            "fullname": user.fullname,
            "email": `${id}${user.email}`,
            "username": `${user.username}${id}`,
            "password": user.password
        }
    });
    const responseBody = await response.json();
    expect(response.status()).toBe(apiData.Register.ExpectedStatus);
    expect(responseBody.message).toBe(apiData.Register.ExpectedMsg);
});

test('Login with wrong password API Test', async ({request})=>{
    const id = Date.now();
    const user = apiData.User;
    const data = {
        "fullname": user.fullname,
        "email": `${id}${user.email}`,
        "username": `${user.username}${id}`,
        "password": user.password
    };
    await request.post(apiData.baseURL + apiData.Register.endpoint, { data: data });

    const response = await request.post(apiData.baseURL + apiData.Login.endpoint, {
        data: {
            "email": data.email,
            "username": data.username,
            "password": apiData.Login.WrongPassword
        }
    });
    const responseBody = await response.json();
    expect(response.status()).toBe(apiData.Login.ExpectedStatus);
    expect(responseBody.message).toBe(apiData.Login.ExpectedMsg);
});

test('PUT User API Test', async ({request})=>{
    const id = Date.now();
    const user = apiData.User;
    const data = {
        "fullname": user.fullname,
        "email": `${id}${user.email}`,
        "username": `${user.username}${id}`,
        "password": user.password
    };
    await request.post(apiData.baseURL + apiData.Register.endpoint, { data: data });
    await request.post(apiData.baseURL + apiData.Login.endpoint, { data: data });

    const response = await request.put(apiData.baseURL + apiData.Update.endpoint, {
        data: {
            "fullname": apiData.Update.fullname,
            "email": `${id}${apiData.Update.email}`,
            "username": `${apiData.Update.username}${id}`
        }
    });
    const responseBody = await response.json();
    expect(response.status()).toBe(apiData.Update.ExpectedStatus);
    expect(responseBody.data.fullname).toBe(apiData.Update.fullname);
});

test('Delete User API Test', async ({request})=>{
    const id = Date.now();
    const user = apiData.User;
    const data = {
        "fullname": user.fullname,
        "email": `${id}${user.email}`,
        "username": `${user.username}${id}`,
        "password": user.password
    };
    await request.post(apiData.baseURL + apiData.Register.endpoint, { data: data });
    await request.post(apiData.baseURL + apiData.Login.endpoint, { data: data });

    const response = await request.delete(apiData.baseURL + apiData.Delete.endpoint);
    const responseBody = await response.json();
    expect(response.status()).toBe(apiData.Delete.ExpectedStatus);
    expect(responseBody.message).toBe(apiData.Delete.ExpectedMsg);
});

});
