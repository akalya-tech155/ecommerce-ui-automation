
import {test,expect} from "@playwright/test"

test("verify login page",async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    page.fill("#user-name","standard_user")
    page.fill("#password","secret_sauce")
    page.click("#login-button")

   await expect(page).toHaveURL(/inventory/)
   
})