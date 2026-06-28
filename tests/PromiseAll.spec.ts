import {test} from '@playwright/test';

test("verify the login page", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    // await page.locator("//input[@name='txtUserName']").fill("sureshit");

    await Promise.all([
        await page.locator("//input[@name='txtUserName']").fill("sureshit"),
        await page.locator("//input[@name='txtPassword']").fill("sureshit"),
        await page.locator("//input[@value='Login']").click(),
        console.log("succefully login"),

    ]);
    
    await page.waitForTimeout(3000);
    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");


})