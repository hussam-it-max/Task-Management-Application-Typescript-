import { describe,it,expect ,beforeEach} from "vitest"
import request from "supertest"
import app from "../app.js";
import User from "../modules/user/user.model.js";
import mongoose from "mongoose";
import { createLoggedInAgent } from "./auth.helper.js";

describe("register user", () => {
  const validUser = { username: "hussam", email: "hussam@example.com", password: "hu123456" };

  it("should return 201, set an httpOnly cookie, and not return the password or token", async () => {
    const response = await request(app).post("/user/register").send(validUser);

    expect(response.status).toBe(201);
    expect(response.headers["set-cookie"]).toEqual(expect.arrayContaining([expect.stringContaining("HttpOnly")]));
    expect(response.body.user.email).toBe("hussam@example.com");
    expect(response.body.user.password).toBeUndefined();
    expect(response.body.token).toBeUndefined();
  });

  it("should save a hashed password, not the plain password", async () => {
    await request(app).post("/user/register").send(validUser);

    const user = await User.findOne({ email: validUser.email }).select("+password");
    expect(user?.password).not.toBe(validUser.password);
  });

  it("should return 409 when the email is already registered", async () => {
    await request(app).post("/user/register").send(validUser);
    const response = await request(app).post("/user/register").send(validUser);

    expect(response.status).toBe(409);
  });
});

describe("login user", () => {
  beforeEach(async () => {
    await request(app)
      .post("/user/register")
      .send({ username: "elias", email: "elias@example.com", password: "abc12345" });
  });

  it("should return 401 with a general message when the password is wrong", async () => {
    const response = await request(app)
      .post("/user/login")
      .send({ email: "elias@example.com", password: "wrongpass1" });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("should return 401 with the same message when the email does not exist", async () => {
    const response = await request(app)
      .post("/user/login")
      .send({ email: "nobody@example.com", password: "abc12345" });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });
});


describe("get current user", () => {
  it("should return 200 and the user when logged in", async () => {
    const agent = request.agent(app);
    await agent
      .post("/user/register")
      .send({ username: "sam", email: "sam@example.com", password: "password123" });

    const response = await agent.get("/user/me");

    expect(response.status).toBe(200);
    expect(response.body.user.email).toBe("sam@example.com");
    expect(response.body.user.password).toBeUndefined();
  });

  it("should return 401 when there is no cookie", async () => {
    const response = await request(app).get("/user/me");

    expect(response.status).toBe(401);
  });

  it("should return 401 when the token is invalid", async () => {
    const response = await request(app)
      .get("/user/me")
      .set("Cookie", "token=not-a-real-token");

    expect(response.status).toBe(401);
  });

  it("should return 401 and clear the cookie when the user no longer exists", async () => {
    const agent = request.agent(app);
    await agent
      .post("/user/register")
      .send({ username: "gone", email: "gone@example.com", password: "password123" });
    await User.deleteMany({});

    const response = await agent.get("/user/me");

    expect(response.status).toBe(401);
    expect(response.headers["set-cookie"]).toEqual(
      expect.arrayContaining([expect.stringContaining("token=;")])
    );
  });
});

describe("get session", () => {
  it("should return 200 with user null when not logged in", async () => {
    const response = await request(app).get("/user/session");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ user: null });
  });

  it("should return 200 with user null when the token is invalid", async () => {
    const response = await request(app).get("/user/session").set("Cookie", "token=not-a-real-token");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ user: null });
  });

  it("should return 200 with the user when logged in", async () => {
    const { agent } = await createLoggedInAgent("sam@example.com");

    const response = await agent.get("/user/session");

    expect(response.status).toBe(200);
    expect(response.body.user.email).toBe("sam@example.com");
    expect(response.body.user.password).toBeUndefined();
  });
});