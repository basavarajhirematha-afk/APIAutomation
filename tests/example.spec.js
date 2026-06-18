import { test, expect, page } from '@playwright/test';
import 'dotenv/config'


const base_url="https://api.github.com"
let username="basavarajhirematha-afk";
let repo="APIAutomation";


test('Create Issue', async ({ request, page }) => {

    //
    console.log("Token:", process.env.GITHUB_TOKEN ? "Loaded" : "Not Loaded");

    const response = await request.post(
        `${base_url}/repos/${username}/${repo}/issues`,
        //"https://github.com/basavarajhirematha-afk/APIAutomation/issues",

        {
            headers: {
                Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                Accept: 'application/vnd.github+json'
            },
            data: {
                title: 'API Issue-1',
                body: 'Created through Playwright'
            }
        }
    );

    //console.log(await response.json());

    console.log("Status:", response.status());
 
    const responseBody = await response.json();
    expect (response).toBeTruthy();
    // console.log(responseBody)

    await page.goto("https://github.com/basavarajhirematha-afk/APIAutomation/issues");
    
    const latest_issue = await page.locator('//div[@id="_r_d_-list-view-container"]/child::ul/div').first();
    
    expect(responseBody.title).toContain("API Issue-1");

    
});
