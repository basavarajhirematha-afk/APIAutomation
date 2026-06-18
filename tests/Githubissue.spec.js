import {test, expect} from '@playwright/test'
import 'dotenv/config'

test('creating issue from github', async({page, request})=>
{
    await page.goto("https://github.com/login");
    await page.locator("#login_field").fill(process.env.GITHUB_USERNAME);
    await page.locator("#password").pressSequentially(process.env.GITHUB_PASSWORD);
    await page.locator("//input[@type='submit']").click();

    await page.goto("https://github.com/basavarajhirematha-afk/APIAutomation/issues");
    await page.locator("//span[text()='New issue']").click();
    await page.getByPlaceholder("Title").fill("creating issue through github");
    await page.getByPlaceholder("Type your description here…").pressSequentially("creating issue through github");
    await page.locator("//span[text()='Create']").click();
    await page.pause();
    //await expect(page).toHaveURL("https://github.com/basavarajhirematha-afk/APIAutomation/issues");

    const issue_list=await request.get("https://api.github.com/repos/basavarajhirematha-afk/APIAutomation/issues",
        {
        headers :
        {
            Authorization : `Bearer ${process.env.GITHUB_TOKEN}`,
            Accept: 'application/vnd.github+json'
        }});
    expect (issue_list.status()).toBe(200);
    const issue_body=await issue_list.json();
    console.log(`Total issue : ${issue_body.length}`);
    console.log(issue_body[0]);
    expect(issue_body[0].title).toContain("creating issue through github");


});