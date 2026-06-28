import {test} from "@playwright/test"

test("verity window handles", async({browser})=>{

    const contex = await browser.newContext();
    const tab1 = await contex.newPage();

    await tab1.goto("file:///C:/Users/EnugurthiPrathibha/Downloads/multiplewindows.html");
    console.log("open successfully");
    await tab1.waitForTimeout(3000);

    const [tab2] = await Promise.all([
        contex.waitForEvent("page"),
        tab1.click("#btn2"),
    ])
    await tab2.waitForLoadState();
    console.log("2nd tab/window opened successfully");
    await tab2.waitForTimeout(3000);

    //  const [tab3] = await Promise.all([
    //     contex.waitForEvent("page"),
    //     tab1.click("#btn3"),
    // ])
    // await tab3.waitForLoadState();
    // console.log("3rd tab/window opened successfully");
    // await tab3.waitForTimeout(3000);
    tab1.click("#btn3")
    //navigate to first window
    await tab1.bringToFront();
    console.log("1st tab/window opened successfully");
    await tab1.waitForTimeout(3000);

    //navigate to 3rd window
    await tab1.bringToFront();
    console.log("3rd tab/window opened successfully");
    await tab1.waitForTimeout(3000);

})