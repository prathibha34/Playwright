import {test} from '@playwright/test';

test("test data",async({page})=>{


//hard coded
    // await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    // await page.waitForTimeout(3000);

    // await page.locator("//input[@name='txtUserName']").fill("sureshit");
    // await page.locator("//input[@name='txtPassword']").fill("sureshit");
    // await page.waitForTimeout(3000);

    let url : string="https://ctcorphyd.com/SureshIT/login.php";
    const username:string = "sureshit";
    const Password:string = "sureshit";

    await page.goto(url);
    await page.locator("//input[@name='txtUserName']").fill(username);
    await page.locator("//input[@name='txtPassword']").fill(Password);
    await page.waitForTimeout(3000);
    
    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");


})