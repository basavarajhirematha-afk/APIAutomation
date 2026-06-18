import {test, expect} from '@playwright/test'

test('creating issue from github', async({page, request})=>
{
    await page.goto("https://github.com/login");
    await page.locator("#login_field").fill();

    await page.goto("https://github.com/basavarajhirematha-afk/APIAutomation/issues");
    await page.locator("//span[text()='New issue']").click();
    await page.getByPlaceholder("Title").fill("creating issue through github");
    await page.getByPlaceholder("Type your description here…").pressSequentially("creating issue through github");
    await page.locator("//span[text()='Create']").click();
})