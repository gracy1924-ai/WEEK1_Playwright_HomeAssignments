import{ chromium, test } from "@playwright/test";

test.only("Launch Browser", async ({page}) => {

   console.log("Launching browser...");
   console.log("Navigating to Google...");
   await page.goto("https://www.youtube.com/");
   console.log("print url:" + page.url());
    console.log("Page title is: " + await page.title());
}) 
