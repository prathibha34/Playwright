import {test} from "@playwright/test"

test("verify the login page", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").click();
    console.log("succefully login");
    await page.waitForTimeout(3000);

    // await page.getByText("Admin").hover();
    await page.locator("//span[text()='Admin']").hover();
    console.log("succefully mouse overed")
    await page.waitForTimeout(3000);

    await page.getByText("Company Info").hover();
    await page.waitForTimeout(3000);

    await page.getByText("General").click();
    await page.waitForTimeout(3000);

    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");


})