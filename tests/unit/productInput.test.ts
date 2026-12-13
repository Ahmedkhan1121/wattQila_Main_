import { describe, expect, it } from "vitest";
import { parseProductInput, parseProductPatch } from "@/lib/productInput";

const base = {
  productName: "ZILO AIO",
  slug: "zilo-aio-qa",
  price: 69000,
  capacityWh: 1004,
  images: ["https://res.cloudinary.com/example/image/upload/cover.webp", "https://res.cloudinary.com/example/image/upload/front.webp"],
};

describe("product image metadata validation", () => {
  it("normalizes admin-provided slugs into safe storefront URL segments", () => {
    const created = parseProductInput({ ...base, slug: "Delta 3 Ultra  3600W!" });
    expect(created.ok && created.input.slug).toBe("delta-3-ultra-3600w");

    const updated = parseProductPatch({ slug: "Delta 3 Ultra  3600W!" });
    expect(updated.ok && updated.input.slug).toBe("delta-3-ultra-3600w");
  });

  it("keeps optional captions and Cloudinary IDs in their image order", () => {
    const result = parseProductInput({
      ...base,
      imageCaptions: ["", "Front Interface"],
      imagePublicIds: ["wattqila_product_cover01", "wattqila_product_front01"],
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.input.imageCaptions).toEqual(["", "Front Interface"]);
      expect(result.input.imagePublicIds).toEqual(["wattqila_product_cover01", "wattqila_product_front01"]);
    }
  });

  it("allows one cover with no additional photos", () => {
    const result = parseProductInput({ ...base, images: [base.images[0]], imageCaptions: [""] });
    expect(result.ok).toBe(true);
  });

  it("rejects more than one cover plus eight additional photos", () => {
    const result = parseProductInput({ ...base, images: Array(10).fill(base.images[0]) });
    expect(result).toMatchObject({ ok: false });
  });

  it("rejects client-provided Cloudinary IDs outside the upload namespace", () => {
    const result = parseProductPatch({ images: [base.images[0]], imagePublicIds: ["another_customer/asset"] });
    expect(result).toMatchObject({ ok: false });
  });
});
