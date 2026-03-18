import { APIRequestContext, expect } from '@playwright/test';

export class UserApiFlow {
  private readonly request: APIRequestContext

  constructor( request: APIRequestContext) {
    this.request = request;
  }

  async apiLogin(username: string, password: string ,token : string) {
    const response = await this.request.post(process.env.BASE_URL!, {
      data: 
      {
        username :username,
        password : password,
        _token : token,
      }
    });
/*
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.text();
    expect(responseBody).toMatch(/200|OK/);
*/

    return response.status();
  }

 
}
