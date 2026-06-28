import {test} from '@playwright/test';

test("verify the file uploading", async({page})=>{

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

    //file uploaded 
    await frame.locator("//input[@id='photofile']").setInputFiles("C:/Users/EnugurthiPrathibha/OneDrive - Ramp Group Technologies/Pictures/Beautiful-Flowers.jpg.webp");
     await page.waitForTimeout(3000);
    console.log("image added succefully");

    await frame.locator("//input[@id ='btnEdit']").click();
     await page.waitForTimeout(3000);
    console.log("added employee");


    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");
});