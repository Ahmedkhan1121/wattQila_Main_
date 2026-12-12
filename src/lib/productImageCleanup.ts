import "server-only";

import { deleteProductImage, isWattQilaProductImageId } from "@/lib/cloudinary";
import { isProductImageReferenced } from "@/lib/catalog";

export type ProductImageCleanupResult = "deleted" | "referenced" | "invalid" | "failed";

/** Delete only assets owned by WattQila and no longer referenced by any product. */
export async function deleteUnreferencedProductImage(
  publicId: string
): Promise<ProductImageCleanupResult> {
  if (!isWattQilaProductImageId(publicId)) return "invalid";
  if (await isProductImageReferenced(publicId)) return "referenced";
  return (await deleteProductImage(publicId)) ? "deleted" : "failed";
}
