import {test,expect} from "@playwright/test";

test("validate login page of life sure",async({page}) => {

    //test steps for login the life sure page
    await page.goto("https://ctcorphyd.com/LifeInsurance_build1/adminlogin.php");
    await page.waitForTimeout(3000);
    await page.getByPlaceholder("Enter your username");
    await page.getByPlaceholder("Enter your username").fill("admin@gmail.com");
    await page.waitForTimeout(3000);

    /* expect(page).toHaveTitle('') */
    await page.getByPlaceholder("Enter your password").fill("admin");
    await page.waitForTimeout(3000);
    
    await page.getByRole("button",{name:'Login'}).click();
    await page.waitForTimeout(3000);
    console.log("login succefully");
    await page.getByRole("link",{name:'Logout'}).click();
    await page.waitForTimeout(3000);
    console.log("logout succefully");

});