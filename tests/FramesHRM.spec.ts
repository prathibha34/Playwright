import {test} from '@playwright/test';

test("verify the login page", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    //using frames
    const frame = await page.frameLocator("//iframe[@name='rightMenu']");
    await page.waitForTimeout(3000);
    await frame.locator("//input[@value='Add']").click();
    await frame.locator("//input[@name='txtEmpFirstName']").fill("prathibha");
    await page.waitForTimeout(3000);
    await frame.locator("//input[@name='txtEmpLastName']").fill("Enugurthi");
    await page.waitForTimeout(3000);
    await frame.locator("//input[@id ='btnEdit']").click();
    console.log("added employee");
    
    //serach field
    await page.locator("//select[@name='loc_code']").selectOption('Emp. First Name');
    await page.waitForTimeout(3000);
    await frame.locator("//input[@name='loc_name']").fill("prathibha");
    await page.waitForTimeout(3000);
    await page.locator("//input[@value='Search']").click();


    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");
});