import { test, expect } from '../fixtures/baseTest';


test.describe('API automation tests with .env config', () => {

  test.only('Login Admin user', async ({ userApi }) => {
    const loginResult = await userApi.apiLogin(process.env.USER!, process.env.PASS!,process.env.token!);
    expect(loginResult). toBe(200);
    console.log("passed");
  });
});
