import {test} from '@playwright/test';

test("verify the login page", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    //using keyboard actions for tab, type(fill) and press(click)
    await page.keyboard.press("Tab");
    await page.waitForTimeout(3000);

    await page.keyboard.type("sureshit");
    await page.waitForTimeout(3000);

    await page.keyboard.press("Tab");
    await page.keyboard.type("sureshit");
    await page.waitForTimeout(3000);

    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(3000);
    console.log("login succefully");

    for(let i=1;i<=2;i++){
        await page.keyboard.press("Tab");
        await page.waitForTimeout(3000);
    }
    await page.keyboard.press("Enter");

});