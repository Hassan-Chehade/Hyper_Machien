import React from "react";
import { formatPrice } from "../price";

// variant: primary | outline | danger, size: sm
// Full class names: Tailwind drops classes it cannot find written out in the source
const variants = { primary: "btn-primary", outline: "btn-outline", danger: "btn-danger" };
export const Button = ({ variant = "primary", size, as: Tag = "button", className = "", ...props }) => (
  <Tag
    type={Tag === "button" ? "button" : undefined}
    className={`btn ${variants[variant]} ${size === "sm" ? "btn-sm" : ""} ${className}`}
    {...props}
  />
);

// Labelled input, textarea or select
export const Field = ({ label, as: Tag = "input", className = "", ...props }) => (
  <label className="block">
    <span className="label">{label}</span>
    <Tag className={`input ${className}`} {...props} />
  </label>
);

export const Card = ({ className = "", ...props }) => <div className={`card ${className}`} {...props} />;

export const SectionHeading = ({ eyebrow, title }) => (
  <div className="text-center mb-8 md:mb-10">
    <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-2">{eyebrow}</p>
    <h2 className="title-page">{title}</h2>
  </div>
);

// One product card for the home page and the products page
export const ProductCard = ({ product, badge, children }) => (
  <Card className="relative flex flex-col p-4 transition-shadow hover:shadow-lg">
    {badge && (
      <span className="absolute top-3 right-3 rounded-control bg-primary-soft px-2 py-1 text-xs font-semibold text-primary">
        {badge}
      </span>
    )}
    <div className="aspect-square mb-4">
      <img
        src={`http://localhost:5000${product.img}`}
        alt={product.name}
        className="object-cover w-full h-full rounded-control"
      />
    </div>
    <p className="text-sm text-muted">{product.category}</p>
    <h3
      className="title-card line-clamp-1 lg:line-clamp-2 lg:min-h-[3.5rem] xl:line-clamp-1 xl:min-h-0"
      title={product.name}
    >{product.name}</h3>
    {/* Always two lines tall, so cards with and without a description match */}
    <p className="text-sm text-muted line-clamp-2 min-h-[2.5rem] mb-2">{product.description}</p>
    <p className="font-semibold text-primary mb-4">{formatPrice(product.price)}</p>
    <div className="mt-auto">{children}</div>
  </Card>
);
