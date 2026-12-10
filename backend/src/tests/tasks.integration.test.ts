import {describe,it,expect,beforeEach} from 'vitest';
import request from "supertest";
import app from '../app.js';
import Task from '../modules/task/task.model.js';
import mongoose from 'mongoose';
import { createLoggedInAgent } from './auth.helper.js';
let agent :Awaited <ReturnType<typeof createLoggedInAgent>>["agent"];
import { ITask } from '../modules/task/task.interface.js';
import { title } from 'node:process';
import expectCookies from 'supertest/lib/cookies.js';
let userId:string;

beforeEach(async()=>{
    ({agent,userId}=await createLoggedInAgent());
});
function createTask(ownerId:string,overrides:Partial<ITask>={}){
    return Task.create({
        title:"Test Task",
        description:"Testing Task",
        status:"todo",
        priority:"high",
        dueDate:new Date("2026-12-31"),
        owner:ownerId,
        ...overrides
    });


}
//-----Authentication--------------------
describe("Authentication on task routes",()=>{
    it("should return 401 when there is no token",async()=>{
        const response=await request(app)
        .get("/task/get-tasks");
        expect(response.status).toBe(401);
    });
    it("should return 401 when the token is invalid",async()=>{
        const response=await request(app)
        .get('/task/get-tasks')
        .set("Cookie","token=this-is-not-valid");
        expect(response.status).toBe(401);
    });
});

//----Get task by Id----------------
describe("get task by Id",()=>{
    describe('Get task by ID',()=>{
    it('should return 400 when the task ID is invalid',async ()=>{
        const response=await agent.get('/task/get-tasks/invalid-id');
        expect(response.status).toBe(400);
    });
    it("should return 404 when the task does not exist",async()=>{
        const nonExisitingID=new mongoose.Types.ObjectId();
        const response=await agent
        .get(`/task/get-tasks/${nonExisitingID}`);
        expect(response.status).toBe(404); 
    });
    it("should return 200 when the task is exist",async()=>{
        const newTask=await createTask(userId,{title:"My Task"});
        const response=await agent
        .get(`/task/get-tasks/${newTask._id}`);
        expect(response.status).toBe(200);
        expect(response.body.title).toBe("My Task"); 
    });
});
});
//------Create Task--------------
describe("Create task",()=>{
    it("it should return 201 and see the task with logged-in user as owner",async()=>{
        const response=await agent
        .post('/task/create-task')
        .send({title:"Test1 Task",
            description:"Testing task creation",
            priority:"high",
            dueDate:"2026-12-31"
        });
        expect(response.status,JSON.stringify(response.body)).toBe(201);
        expect(response.body.title).toBe("Test1 Task");
        expect(response.body.status).toBe("todo");

    const saved=await Task.findById(response.body._id);
    expect(saved).not.toBeNull();
    expect(saved?.owner.toString()).toBe(userId);
    });
    it("should return 400  when the title is missing",async()=>{
        const response=await agent
        .post("/task/create-task")
        .send({description: "Testing task creation",
      priority: "high",
      dueDate: "2026-12-31",
        });
        expect(response.status).toBe(400);
        expect(response.body.errors).toContainEqual(
            expect.objectContaining({field:"title"})
        );
        expect(await Task.countDocuments()).toBe(0);

    });
    

});

//-----------Update Task------------------

describe("Update task",()=>{
    it("should return 200 and update the task",async()=>{
        const task=await createTask(userId,{title:"old Task"});
        const response=await agent
        .put('/task/update-tasks')
        .send({_id:task._id.toString(),title:"New Title"});
        expect(response.status).toBe(200);
        expect(response.body.title).toBe("New Title");
       const updated = await Task.findById(task._id);
      expect(updated!.title).toBe("New Title");
      expect(updated!.priority).toBe("high");


    });
    it("should return 400 when the task ID is not valid", async () => {
    const response = await agent
      .put("/task/update-tasks")
      .send({ _id: "invalid-task", title: "New title" });

    expect(response.status).toBe(400);
  });
   it("should return 400 when the task ID is empty", async () => {
    const response = await agent
      .put("/task/update-tasks")
      .send({ _id: "", title: "New title" });

    expect(response.status).toBe(400);
    expect(response.body.errors).toContainEqual(
      expect.objectContaining({ field: "_id" })
    );
  });
    it('should return 404 when the task in not exists',async()=>{
        const nonExisitingID=await new mongoose.Types.ObjectId();
        const response=await agent
        .put('/task/update-tasks')
        .send({
            _id:nonExisitingID.toString(),
            title:'updated title'
        });
        expect(response.status).toBe(404);

    });

});
//---Get all tasks----------------
describe("get all tasks",()=>{
    it("should return 200 and an empty list when the user has no tasks",async()=>{
        const response=await agent
        .get('/task/get-tasks');
        expect(response.status).toBe(200);
        expect(response.body.tasks).toEqual([]);
        expect(response.body.totalTasks).toBe(0);
    });
    it("should return 200 and the user's tasks", async () => {
    await createTask(userId, { title: "Task 1" });
    await createTask(userId, { title: "Task 2" });

    const response = await agent.get("/task/get-tasks");

    expect(response.status).toBe(200);
    expect(response.body.tasks).toHaveLength(2);
    expect(response.body.totalTasks).toBe(2);
  });
})
// ─── Ownership: users only see and change their own tasks ────────
describe("Task ownership",()=>{
    it("should not show another user's task (404)",async()=>{
        const task=await createTask(userId,{title:"private task"});
        const {agent:otherAgent}=await createLoggedInAgent("other@example.com");
        const response=await otherAgent
        .get(`/task/get-tasks/${task._id}`);
        expect(response.status).toBe(404);
    });
    it("should only return the logged-in user's tasks", async () => {
    const { userId: otherUserId } = await createLoggedInAgent("other@example.com");
    await createTask(userId, { title: "Mine" });
    await createTask(otherUserId, { title: "Not mine" });

    const response = await agent.get("/task/get-tasks");

    expect(response.status).toBe(200);
    expect(response.body.totalTasks).toBe(1);
    expect(response.body.tasks[0].title).toBe("Mine");
  });

  it("should not let another user update the task", async () => {
    const task = await createTask(userId, { title: "Original" });
    const { agent: otherAgent } = await createLoggedInAgent("other@example.com");

    const response = await otherAgent
      .put("/task/update-tasks")
      .send({ _id: task._id.toString(), title: "Hacked" });

    expect(response.status).toBe(404);
    const unchanged = await Task.findById(task._id);
    expect(unchanged!.title).toBe("Original");
  });

  it("should ignore an owner sent in the body when creating a task", async () => {
    const { userId: otherUserId } = await createLoggedInAgent("other@example.com");

    const response = await agent.post("/task/create-task").send({
      title: "My task",
      description: "Trying to set another owner",
      dueDate: "2026-12-31",
      owner: otherUserId,
    });

    expect(response.status).toBe(201);
    const saved = await Task.findById(response.body._id);
    expect(saved!.owner.toString()).toBe(userId);
  });
})
























