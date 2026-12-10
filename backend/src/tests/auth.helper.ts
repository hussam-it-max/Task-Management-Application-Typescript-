import request from "supertest";
import app from "../app.js";

export async function createLoggedInAgent(email="owner@example.com"){
    const agent=request.agent(app);

    const response=await agent.post('/user/register')
    .send({username:"owner",email,password:"password123"});
    if(response.status !==201){
        throw new Error(
            `Test setup failed:register returned ${response.status} ${response.text}`
        );
    }
    return {agent,userId:response.body.user._id as string}
    }
