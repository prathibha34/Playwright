import {test} from '@playwright/test'

test("verify the login page", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");


});