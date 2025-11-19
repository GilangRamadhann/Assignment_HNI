import request from "supertest";
import app from "../app.js";

describe("Auth API", () => {
  it("harus menolak jika body kosong", async () => {
    const res = await request(app).post("/api/auth/login").send({});
    expect(res.statusCode).toBe(400);
  });
});
