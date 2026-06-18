import {test,expect} from '@playwright/test'
import 'dotenv/config'

test("generating token", async({request})=>{

const Base_url="https://github.com/login"
 let token_resp=await request.post(`${Base_url}/github-copilot/chat/token`, 
    {headers : 
        {
            Accept : "application/json; charset=utf-8"
        },
    body : 
        {
            username : "basavaraj.hirematha@geekyants.com",
            password : "Basunh@9669#"
        }
    });
    expect(token_resp.status()).toBe(200);
    const response = await token_resp.json();
    console.log(response);
    let token = response.token;
    console.log(`token : ${token}`);
});


test("creating an issue", async({request})=>{
const Issueurl="https://github.com/_graphql"
const response=await request.post(Issueurl, 
        {
            headers :
            {
                
                Authorization : `${GITHUB}`,
                Accept: 'application/vnd.github+json'
            },
            data : 
            {
            title : "API issue",
            body : "Unable to create repository"
            }
    });
console.log(response.status());
expect.soft(response.status()).toBe(201);
const jsonbody=await response.text;
console.log(jsonbody.title);
//expect.soft(issue.ok()).toBeTruthy();


});