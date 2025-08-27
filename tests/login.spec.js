
import { test, expect } from '@playwright/test';
import { notEqual } from 'assert';

test("Logintosite", async ({ page }) =>
    
    {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/auth/login")

  await page.locator("input[name='username']").fill("Admin")

    await page.locator("input[type='password']").fill("admin123")

    await page.locator("button[type='submit']").click()
   await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/dashboard/index")
   
     await page.getByRole('link', { name: 'Buzz'}).click();

     await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/buzz/viewBuzz");

     await page.locator("textarea[class='oxd-buzz-post-input']").fill("Hey check my first post")

         await page.locator("button[type='submit']").click()


      
}

);