import {test,devices} from "@playwright/test"
test.use(devices['realme 8']);

test("verift mobile testing", async({page})=>{

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit");
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").tap();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    await page.getByRole("link",{name:'Logout'}).tap();
    console.log("succefully logout");


});