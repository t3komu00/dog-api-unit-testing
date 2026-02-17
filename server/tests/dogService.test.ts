

import { describe, it, expect, vi, beforeEach } from "vitest";
import { getRandomDogImage } from "../services/dogService";

describe("dogService - getRandomDogImage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("Test 1: returns imageUrl (from message) and status success, and calls fetch once", async () => {
    const mockedApiResponse = {
      message: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
      status: "success",
    };

    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockedApiResponse,
    } as any);

    const result = await getRandomDogImage();

    expect(result.imageUrl).toBe(mockedApiResponse.message);
    expect(result.status).toBe("success");
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("Test 2: rejects when response.ok is false (500) and throws correct error message", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as any);

    await expect(getRandomDogImage()).rejects.toThrow(
      "Failed to fetch dog image: Dog API returned status 500"
    );
  });
});
