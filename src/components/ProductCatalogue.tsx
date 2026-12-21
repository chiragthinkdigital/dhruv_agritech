"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import {
  productCategories,
  products,
  type Product,
  type ProductCategory,
} from "@/data/products";
import styles from "./ProductCatalogue.module.css";

const allProducts = "All products";
const filterOptions: (ProductCategory | typeof allProducts)[] = [
  allProducts,
  ...productCategories,
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function searchableText(product: Product) {
  return normalize(
    [
      product.name,
      product.displayName,
      product.category,
      product.description,
      product.composition,
      product.applicationMethod,
      product.dosage,
      ...product.benefits,
      ...product.packSizes,
      ...product.crops,
    ].join(" "),
  );
}

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  const inquiryHref = `https://wa.me/918830026106?text=${encodeURIComponent(
    `Hello Dhruv AgriTech, I am interested in ${product.displayName}. Please share product details and quotation.`,
  )}`;
  const meta = product.packSizes.length > 0
    ? `Available in ${product.packSizes.join(", ")}`
    : product.applicationMethod || "Product details on request";

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#0e3b2a]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(14,59,42,0.10)]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View ${product.displayName} product information`}
        className="relative block aspect-[4/3.8] w-full overflow-hidden bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--mid)]"
      >
        <Image
          src={product.image}
          alt={`Dhruv product packaging: ${product.displayName}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-7 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </button>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-[0.67rem] font-bold tracking-[0.14em] text-[var(--mid)] uppercase">
          {product.category}
        </span>
        <h3 className="mt-2 font-heading text-[1.35rem] font-medium leading-snug tracking-[-0.02em] text-[var(--ink)]">
          {product.displayName}
        </h3>
        <p className="mt-2 text-[0.8rem] font-medium leading-relaxed text-[#5a7465]">
          {meta}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#355445]">
          {product.description || "Contact Dhruv for more information about this product."}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--deep)] px-5 text-[0.72rem] font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
          >
            View product <ArrowUpRight />
          </button>
          <a
            href={inquiryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center rounded-full border border-[#0e3b2a]/20 px-5 text-[0.72rem] font-bold tracking-[0.1em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
          >
            Inquiry
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
  }, [product]);

  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="product-dialog-heading"
      onClose={onClose}
      onClick={onDialogClick}
    >
      {product ? (
        <div className="grid max-h-[min(740px,calc(100vh-2rem))] min-h-0 overflow-hidden md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[240px] bg-white md:min-h-0">
            <Image
              src={product.image}
              alt={`Dhruv product packaging: ${product.displayName}`}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-contain p-8 md:p-12"
            />
          </div>
          <div className="min-h-0 overflow-y-auto p-6 pb-8 md:p-10">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close product information"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-[#0e3b2a]/15 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
            >
              <CloseIcon />
            </button>
            <span className="block pr-12 text-[0.7rem] font-bold tracking-[0.14em] text-[var(--mid)] uppercase">
              {product.category}
            </span>
            <h2
              id="product-dialog-heading"
              className="mt-2 pr-8 font-heading text-2xl font-medium leading-tight tracking-[-0.03em] text-[var(--ink)] md:text-3xl"
            >
              {product.displayName}
            </h2>
            {product.description ? (
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                {product.description}
              </p>
            ) : (
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                Contact Dhruv for more information about this product.
              </p>
            )}
            {product.benefits.length > 0 && (
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#355445]">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2">
                    <span aria-hidden="true" className="text-[var(--mid)]">
                      •
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            )}
            {(product.composition ||
              product.applicationMethod ||
              product.dosage ||
              product.packSizes.length > 0 ||
              product.crops.length > 0) && (
              <dl className="mt-7 grid gap-4 border-t border-[#0e3b2a]/10 pt-6 text-sm">
                {product.composition && (
                  <div>
                    <dt className="font-bold text-[var(--ink)]">Composition</dt>
                    <dd className="mt-1 leading-relaxed text-[#355445]">
                      {product.composition}
                    </dd>
                  </div>
                )}
                {product.applicationMethod && (
                  <div>
                    <dt className="font-bold text-[var(--ink)]">Application</dt>
                    <dd className="mt-1 leading-relaxed text-[#355445]">
                      {product.applicationMethod}
                    </dd>
                  </div>
                )}
                {product.dosage && (
                  <div>
                    <dt className="font-bold text-[var(--ink)]">Dosage</dt>
                    <dd className="mt-1 leading-relaxed text-[#355445]">
                      {product.dosage}
                    </dd>
                  </div>
                )}
                {product.packSizes.length > 0 && (
                  <div>
                    <dt className="font-bold text-[var(--ink)]">Pack sizes</dt>
                    <dd className="mt-1 leading-relaxed text-[#355445]">
                      {product.packSizes.join(", ")}
                    </dd>
                  </div>
                )}
                {product.crops.length > 0 && (
                  <div>
                    <dt className="font-bold text-[var(--ink)]">Suitable crops</dt>
                    <dd className="mt-1 leading-relaxed text-[#355445]">
                      {product.crops.join(", ")}
                    </dd>
                  </div>
                )}
              </dl>
            )}
            {product.sourceConflicts.length > 0 && (
              <p className="mt-6 border-l-2 border-[#c5a66b] bg-[#fbf5ea] px-4 py-3 text-xs leading-relaxed text-[#765526]">
                {product.sourceConflicts.join(" ")}
              </p>
            )}
            {product.handlingNotes.length > 0 && (
              <div className="mt-6 text-xs leading-relaxed text-[#355445]">
                <strong className="block text-[var(--ink)]">Handling</strong>
                <ul className="mt-2 space-y-1">
                  {product.handlingNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

export default function ProductCatalogue() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() =>
    (searchParams.get("q") ?? "").slice(0, 200),
  );
  const [category, setCategory] = useState<(typeof allProducts) | ProductCategory>(
    () => {
      const value = searchParams.get("category");
      return productCategories.includes(value as ProductCategory)
        ? (value as ProductCategory)
        : allProducts;
    },
  );
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const product = products.find((item) => item.id === id);
      if (product) setSelected(product);
    };
    window.addEventListener("open-product", onOpen);
    return () => window.removeEventListener("open-product", onOpen);
  }, []);

  const normalizedQuery = normalize(query.trim());

  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const inCategory =
          category === allProducts || product.category === category;
        return (
          inCategory &&
          (!normalizedQuery || searchableText(product).includes(normalizedQuery))
        );
      }),
    [category, normalizedQuery],
  );

  const grouped = category === allProducts && !normalizedQuery;
  const groups = grouped
    ? productCategories
        .map((name) => ({
          name,
          items: filtered.filter((product) => product.category === name),
        }))
        .filter((group) => group.items.length > 0)
    : [];

  const countLabel = normalizedQuery
    ? `${filtered.length} matching product${filtered.length === 1 ? "" : "s"}`
    : `${filtered.length} item${filtered.length === 1 ? "" : "s"} in this collection`;

  return (
    <section
      id="products-catalogue"
      aria-labelledby="catalogue-heading"
      className="scroll-mt-24 bg-[#E7F9D6] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
            Search products or nutrients
          </p>
          <h2
            id="catalogue-heading"
            className="mt-5 font-heading text-[clamp(2.2rem,5.5vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]"
          >
            Explore the collection.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#355445]">
            Search product names, nutrients, composition terms and product
            families across Dhruv&apos;s product range.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <label className="flex min-h-[52px] w-full max-w-[475px] items-center gap-3 border border-[#0e3b2a]/15 bg-white px-4 text-[var(--mid)] focus-within:border-[var(--mid)] focus-within:ring-1 focus-within:ring-[var(--mid)]">
            <SearchIcon />
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              maxLength={200}
              autoComplete="off"
              onChange={(event) => setQuery(event.target.value.slice(0, 200))}
              placeholder="Search products, e.g. NEOFERT Zn, Zinc, Calcium, Micronutrients..."
              className="w-full min-w-0 border-0 bg-transparent py-3 text-sm text-[var(--ink)] outline-none placeholder:text-[#7a8a7d]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear product search"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--deep)] transition-colors hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
              >
                <CloseIcon />
              </button>
            )}
          </label>
          <a
            href="/documents/dhruv-agritechnologies-company-brochure.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
          >
            Download company profile <ArrowUpRight />
          </a>
        </div>

        <div
          className="mt-5 flex flex-wrap gap-2.5"
          aria-label="Filter products by range"
        >
          {filterOptions.map((name) => {
            const active = category === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(name)}
                className={`min-h-[39px] rounded-full border px-4 py-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)] ${
                  active
                    ? "border-[var(--deep)] bg-[var(--deep)] text-white"
                    : "border-[#0e3b2a]/15 bg-white text-[#47554a] hover:border-[var(--deep)] hover:text-[var(--deep)]"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#627265]" role="status">
          {countLabel}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-3 border border-[#0e3b2a]/12 bg-white px-6 py-16 text-center">
            <h3 className="font-heading text-2xl font-medium text-[var(--ink)]">
              No products found
            </h3>
            <p className="mt-2 text-sm text-[#355445]">
              Try another search or product family.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(allProducts);
              }}
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--deep)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              Clear search
            </button>
          </div>
        ) : grouped ? (
          <div className="mt-3 grid gap-12 md:gap-16">
            {groups.map((group) => (
              <section
                key={group.name}
                aria-labelledby={`catalogue-category-${group.name}`}
              >
                <h2
                  id={`catalogue-category-${group.name}`}
                  className="mb-5 flex items-center gap-4 font-heading text-xs font-bold tracking-[0.14em] text-[var(--deep)] uppercase after:h-px after:flex-1 after:bg-gradient-to-r after:from-[#0e3b2a]/15 after:to-transparent"
                >
                  {group.name}
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={setSelected}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelected}
              />
            ))}
          </div>
        )}
      </div>

      <ProductDialog product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
