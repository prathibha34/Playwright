import {test} from '@playwright/test';


test("verify the login page of screenshots", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.screenshot({path: 'C:/Playwright/Screenshots/Wholepage.png', fullPage:true});
    console.log("Screenshot of whole page is taken");
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    await page.screenshot({path: 'C:/Playwright/Screenshots/afterloginpage.png', fullPage:true});
    console.log("Screenshot of after login page is taken");
     await page.waitForTimeout(3000);

    await page.getByRole('link', {name:'Logout'}).screenshot({path: 'C:/Playwright/Screenshots/logoutpage.png' });
    console.log("Screenshot of logout is taken");
     await page.waitForTimeout(3000);

     await page.screenshot({path: 'C:/Playwright/Screenshots/particularea.png',clip:{x:500, y:500, width: 500, height: 500} });
    await page.waitForTimeout(3000);
    await page.getByRole('link',{name:'Logout'}).click();
    console.log("succefully logout");


});