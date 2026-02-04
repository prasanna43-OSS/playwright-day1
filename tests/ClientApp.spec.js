import { test, expect } from '@playwright/test';
import { title } from 'node:process';

test('Client App login', async ({page})=>
    
{    
    const productName = "ZARA COAT 3";
    const product = page.locator(".card-body")
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("vprasanna2212@gmail.com");
    await page.locator("#userPassword").fill("Test@123");
    await page.locator("#login").click();
    const title = await page.locator(".card-body b").allTextContents();
    console.log(title)
    const Count =product.count();
    console.log(Count)
    for(let i= 0 ; i<= Count;i++){
      if(await product.nth(i).locator("b").textContent() === productName ){
         await product.nth(i).locator("text= Add To Cart").click();
         break;
      }
    }



});