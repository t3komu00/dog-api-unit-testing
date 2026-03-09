


import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app";

describe("API Tests for Dog API", () => {

  // Test 1 - Positive API test
  it("Test 1: should return random dog image", async () => {

    const res = await request(app).get("/api/dogs/random");

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    expect(res.body.data).toBeDefined();
    expect(res.body.data.imageUrl).toBeDefined();

    expect(typeof res.body.data.imageUrl).toBe("string");

  });


  // Test 2 - Negative API test
  it("Test 2: should return 404 for invalid route", async () => {

    const res = await request(app).get("/api/dogs/invalid");

    expect(res.status).toBe(404);

    expect(res.body.error).toBeDefined();

  });

});