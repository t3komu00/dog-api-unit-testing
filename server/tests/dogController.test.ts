

import { describe, it, expect, vi, beforeEach } from "vitest";
import { getDogImage } from "../controllers/dogController";
import * as dogService from "../services/dogService";

describe("dogController - getDogImage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("Test 3: should return success true and mocked JSON from service", async () => {
    const mockedDogData = {
      imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
      status: "success",
    };

    vi.spyOn(dogService, "getRandomDogImage").mockResolvedValue(mockedDogData);

    const req = {} as any;

    const jsonMock = vi.fn();
    const statusMock = vi.fn().mockReturnThis();

    const res = {
      json: jsonMock,
      status: statusMock,
    } as any;

    await getDogImage(req, res);

    expect(jsonMock).toHaveBeenCalledWith({
      success: true,
      data: mockedDogData,
    });

    // optional: ensure it did NOT set error status
    expect(statusMock).not.toHaveBeenCalled();
  });
});
