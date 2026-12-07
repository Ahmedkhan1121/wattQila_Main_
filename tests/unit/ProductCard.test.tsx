import { render, screen, fireEvent } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Product } from "@/types";
import ProductCard from "@/components/ProductCard";

const mocks = vi.hoisted(() => ({ addToCart: vi.fn() }));

vi.mock("@/context/CartContext", () => ({
  useCart: () => ({ addToCart: mocks.addToCart }),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

const product: Product = {
  id: "delta-3-test",
  slug: "delta-3-test",
  name: "Delta 3 Test",
  series: "Delta",
  tagline: "A compact backup station",
  badge: "New",
  price: 100000,
  formattedPrice: "PKR 100,000",
  capacityWh: 1024,
  acContinuousW: 1800,
  surgeW: 3600,
  batteryChemistry: "LiFePO4",
  cycleLife: "3000 cycles",
  upsLatency: "20 ms",
  weightKg: 12,
  dimensions: "40 × 20 × 20 cm",
  portsCount: 8,
  portsBreakdown: { ac: "4", usbC: "2", usbA: "1", dcCar: "1" },
  rechargeTimes: { wallAc: "1h", solarMppt: "2h", car12V: "10h" },
  image: "/images/products/delta-3.webp",
  features: ["Fast charging"],
  recommendedUse: ["Home backup"],
  appliancesRuntime: [],
  expandable: false,
};

describe("ProductCard", () => {
  beforeEach(() => mocks.addToCart.mockClear());

  it("shows product details and links to its product page", () => {
    render(<ProductCard product={product} />);
    expect(screen.getByRole("heading", { name: product.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: product.name })).toHaveAttribute(
      "href",
      `/power-stations/${product.slug}`
    );
    expect(screen.getByRole("img", { name: product.name })).toBeInTheDocument();
  });

  it("adds one of the displayed product to cart", () => {
    render(<ProductCard product={product} />);
    fireEvent.click(screen.getAllByRole("button", { name: /add to cart/i })[0]);
    expect(mocks.addToCart).toHaveBeenCalledWith(product, 1);
  });
});
