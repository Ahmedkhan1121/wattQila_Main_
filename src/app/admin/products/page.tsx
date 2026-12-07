"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductRecord } from "@/types";

const eyebrow = "text-[11px] font-semibold uppercase leading-4 tracking-[0.08em]";
const panel = "rounded-xl border border-[#c5c6ca]/30 bg-white p-space-lg shadow-sm";

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    const res = await fetch("/api/products?all=true");
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not load products");
    setProducts(Array.isArray(data.products) ? data.products : []);
  }, []);

  useEffect(() => {
    loadProducts()
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [loadProducts]);

  const handleDelete = async (product: ProductRecord) => {
    if (!window.confirm(`Delete "${product.productName}" from the catalogue?`)) return;
    setBusyId(product.id);
    setError(null);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not delete product");
      await loadProducts();
      router.refresh();
    } catch (err) {
      setError((err as Error).message || "Could not delete product");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleStatus = async (product: ProductRecord) => {
    const status = product.status === "Published" ? "Archived" : "Published";
    setBusyId(product.id);
    setError(null);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update product");
      await loadProducts();
      router.refresh();
    } catch (err) {
      setError((err as Error).message || "Could not update product");
    } finally {
      setBusyId(null);
    }
  };

  const maxCapacity = products.length
    ? Math.max(...products.map((product) => product.maxExpandableWh ?? product.capacityWh))
    : 0;
  const stats = [
    { label: "Catalog SKUs", value: String(products.length), icon: "inventory_2" },
    {
      label: "Expandable units",
      value: String(products.filter((product) => product.expandable).length),
      icon: "battery_charging_full",
    },
    {
      label: "LiFePO4 models",
      value: String(
        products.filter((product) =>
          product.batteryChemistry.toLowerCase().includes("lifepo")
        ).length
      ),
      icon: "verified",
    },
    {
      label: "Max configured capacity",
      value: `${maxCapacity.toLocaleString()}Wh`,
      icon: "bolt",
    },
  ];

  return (
    <main className="space-y-space-xl">
      <section data-motion-reveal>
        <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
          <div>
            <span className={`${eyebrow} text-[#4d6700]`}>Catalog &amp; Brand</span>
            <h1 className="mt-space-xs text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-[#191c1b]">
              Products Master
            </h1>
            <p className="mt-space-xs max-w-2xl text-[14px] leading-6 text-[#6b6e70]">
              Create, update and retire products. The storefront, calculator, cart
              and WhatsApp order details all read from this shared catalogue.
            </p>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-lg bg-[#000000] px-5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#4d6700]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Product
          </Link>
        </div>

        <div className="mt-space-md grid grid-cols-2 gap-space-sm lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className={panel}>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edeeeb] text-[#4d6700]">
                <span className="material-symbols-outlined text-[20px]">{stat.icon}</span>
              </span>
              <p className="mt-space-sm text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b6e70]">
                {stat.label}
              </p>
              <p className="mt-1 text-[22px] font-semibold text-[#191c1b]">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-[#ffdad6] px-4 py-3 text-[12px] font-semibold text-[#93000a]">
          <span className="material-symbols-outlined text-[18px]">error</span>
          {error}
        </div>
      )}

      <section data-motion-reveal className={panel}>
        <div className="flex flex-col justify-between gap-space-sm md:flex-row md:items-end">
          <div>
            <span className={`${eyebrow} text-[#4d6700]`}>Active Catalogue</span>
            <h2 className="mt-space-xs text-[20px] font-semibold text-[#191c1b]">
              All power stations
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#edeeeb] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4d700]" />
            {loading ? "Loading" : "Editable"}
          </span>
        </div>

        <div className="mt-space-md overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#c5c6ca]/40 text-[10px] font-bold uppercase tracking-wider text-[#6b6e70]">
                <th className="pb-space-sm pr-space-sm">Product</th>
                <th className="pb-space-sm pr-space-sm">Series</th>
                <th className="pb-space-sm pr-space-sm">Capacity</th>
                <th className="pb-space-sm pr-space-sm">AC Output</th>
                <th className="pb-space-sm pr-space-sm">Price</th>
                <th className="pb-space-sm pr-space-sm">Status</th>
                <th className="pb-space-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5c6ca]/30">
              {products.map((product) => (
                <tr key={product.id} className="align-middle">
                  <td className="py-space-sm pr-space-sm">
                    <div className="flex items-center gap-space-sm">
                      <img
                        src={product.image}
                        alt=""
                        className="h-11 w-11 shrink-0 rounded-lg border border-[#c5c6ca]/30 bg-white object-contain p-1"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#191c1b]">
                          {product.productName}
                        </p>
                        <p className="truncate text-[11px] text-[#6b6e70]">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-space-sm pr-space-sm text-[#44474a]">{product.productType}</td>
                  <td className="py-space-sm pr-space-sm text-[#44474a]">
                    {product.capacityWh.toLocaleString()}Wh
                  </td>
                  <td className="py-space-sm pr-space-sm text-[#44474a]">
                    {product.continuousOutput.toLocaleString()}W
                  </td>
                  <td className="py-space-sm pr-space-sm font-semibold text-[#191c1b]">
                    {product.formattedPrice}
                  </td>
                  <td className="py-space-sm pr-space-sm">
                    <button
                      type="button"
                      disabled={busyId === product.id}
                      onClick={() => handleToggleStatus(product)}
                      title="Toggle Published / Archived"
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider disabled:opacity-50 ${
                        product.status === "Published"
                          ? "bg-[#bcf511]/30 text-[#151f00]"
                          : product.status === "Archived"
                          ? "bg-[#edeeeb] text-[#6b6e70]"
                          : "bg-[#ffdad6] text-[#93000a]"
                      }`}
                    >
                      {product.status}
                    </button>
                  </td>
                  <td className="py-space-sm">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        title="Edit product"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c5c6ca]/50 text-[#191c1b] transition-colors hover:bg-[#edeeeb]"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </Link>
                      <button
                        type="button"
                        disabled={busyId === product.id}
                        onClick={() => handleDelete(product)}
                        title="Delete product"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#93000a]/30 text-[#93000a] transition-colors hover:bg-[#ffdad6]/50 disabled:opacity-50"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && products.length === 0 && (
            <p className="py-10 text-center text-[13px] text-[#6b6e70]">
              No products yet. Add the first one to populate the storefront.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
