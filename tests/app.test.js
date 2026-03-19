const request = require("supertest");
const app = require("../app");

describe("API Tests", () => {

  it("GET / should return API running", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("API is running");
  });

  it("GET /api/hello should return message", async () => {
    const res = await request(app).get("/api/hello");
    expect(res.body.message).toBe("Hello World");
  });

  it("GET /api/user/:name should return name", async () => {
    const res = await request(app).get("/api/user/kalyan");
    expect(res.body.user).toBe("kalyan");
  });

  it("GET /api/count should return count", async () => {
    const res = await request(app).get("/api/count");
    expect(res.body.count).toBe(1);
  });

});