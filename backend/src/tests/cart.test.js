import request from "supertest";
import app from "../app.js";

describe("Cart API", () => {
  it("harus menolak akses tanpa token", async () => {
    const res = await request(app).get("/api/cart");
    expect(res.statusCode).toBe(401);
  });
});
