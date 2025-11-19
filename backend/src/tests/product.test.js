import request from "supertest";
import app from "../app.js";

describe("Produk API", () => {
  it("harus menolak akses tanpa token", async () => {
    const res = await request(app).get("/api/products");
    expect(res.statusCode).toBe(401);
  });
});
