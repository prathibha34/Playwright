
import {test} from "@playwright/test";

test("verify Dropdown and checkboxes",async({page}) => {

    await page.goto("https://ctcorphyd.com/SureshIT/login.php");
    await page.waitForTimeout(3000);

    await page.locator("//input[@name='txtUserName']").fill("sureshit")

    await page.locator("//input[@name='txtPassword']").fill("sureshit");
    await page.waitForTimeout(3000);

    await page.locator("//input[@value='Login']").click();
    await page.waitForTimeout(3000);
    console.log("succefully login");

    //Enter into frames
    const frame = page.frameLocator("#rightMenu");

    //handle dropdown by using selectoption with visible text 
    // await frame.locator("//select[@name='loc_code']").selectOption("Emp. First Name");

    //handle dropdown by using selectoption with index value
    await frame.locator("//select[@name='loc_code']").selectOption({index:1});

    //handle dropdown by using selectoption with value attribute 
    // await frame.locator("//select[@name='loc_code']").selectOption({value:"1"});
    await page.waitForTimeout(3000);

    //enter search data
    await frame.locator("//input[@name='loc_name']").fill("0208");
    await page.waitForTimeout(3000);
    
    //click search button
    await frame.locator("//input[@value='Search']").click();
    await page.waitForTimeout(3000);

    //click checkbox 
    await frame.locator("//input[@value='0208']").check();
    await page.waitForTimeout(3000);

    //click delete button
    await frame.locator("//input[@value='Delete']").click();
    await page.waitForTimeout(3000);


    await page.getByRole("link",{name:'Logout'}).click();
    console.log("succefully logout");

});