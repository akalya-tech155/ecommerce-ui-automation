
import {test,expect} from "@playwright/test"

test("verify login page",async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button")
    await expect(page).toHaveURL(/inventory/)

    await page.waitForTimeout(5000)


})


//import {test,expect} from "@playwright/test"
test('add to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click("a[id='item_4_title_link'] div[class='inventory_item_name ']");
  await expect(page.locator(".inventory_details_name.large_size")).toHaveText('Sauce Labs Backpack');
  await page.waitForTimeout(5000)
});

