import { beforeEach, describe, expect, it, vi } from "vitest";

const { deleteProductImage, isWattQilaProductImageId, isProductImageReferenced } = vi.hoisted(() => ({
  deleteProductImage: vi.fn(),
  isWattQilaProductImageId: vi.fn(),
  isProductImageReferenced: vi.fn(),
}));

vi.mock("@/lib/cloudinary", () => ({ deleteProductImage, isWattQilaProductImageId }));
vi.mock("@/lib/catalog", () => ({ isProductImageReferenced }));

import { deleteUnreferencedProductImage } from "@/lib/productImageCleanup";

describe("Cloudinary product image cleanup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    isWattQilaProductImageId.mockReturnValue(true);
    isProductImageReferenced.mockResolvedValue(false);
    deleteProductImage.mockResolvedValue(true);
  });

  it("refuses to delete an asset still referenced by a product", async () => {
    isProductImageReferenced.mockResolvedValue(true);

    await expect(deleteUnreferencedProductImage("wattqila_product_shared"))
      .resolves.toBe("referenced");
    expect(deleteProductImage).not.toHaveBeenCalled();
  });

  it("deletes a valid asset only after confirming it is unreferenced", async () => {
    await expect(deleteUnreferencedProductImage("wattqila_product_old"))
      .resolves.toBe("deleted");
    expect(isProductImageReferenced).toHaveBeenCalledWith("wattqila_product_old");
    expect(deleteProductImage).toHaveBeenCalledWith("wattqila_product_old");
  });

  it("does not query or delete IDs outside WattQila's namespace", async () => {
    isWattQilaProductImageId.mockReturnValue(false);

    await expect(deleteUnreferencedProductImage("another-account/image"))
      .resolves.toBe("invalid");
    expect(isProductImageReferenced).not.toHaveBeenCalled();
    expect(deleteProductImage).not.toHaveBeenCalled();
  });
});
