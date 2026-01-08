"use client";

import { useEffect, useState } from "react";

export type Product = {
  id: string;
  name: string;
  price: string;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
  initialProduct?: Product | null;
};

export default function ProductManagementModal({
  isOpen,
  onClose,
  onSave,
  initialProduct,
}: Props) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
    rating: "0",
    reviews: "0",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isEditing = Boolean(initialProduct);

  useEffect(() => {
    if (initialProduct) {
      setFormData({
        name: initialProduct.name,
        price: initialProduct.price.replace("$", ""),
        category: initialProduct.category,
        description: initialProduct.description,
        image: initialProduct.image,
        rating: initialProduct.rating.toString(),
        reviews: initialProduct.reviews.toString(),
      });
    } else {
      resetForm();
    }
  }, [initialProduct, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.price.trim()) {
      newErrors.price = "Price is required";
    } else if (!/^\$?\d+(\.\d{2})?$/.test(formData.price)) {
      newErrors.price = "Please enter a valid price (e.g., $99.99 or 99.99)";
    }

    if (!formData.category.trim()) {
      newErrors.category = "Category is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.image.trim()) {
      newErrors.image = "Image URL is required";
    } else if (!/^https?:\/\/.+/.test(formData.image)) {
      newErrors.image = "Please enter a valid image URL";
    }

    const rating = parseFloat(formData.rating);
    if (isNaN(rating) || rating < 0 || rating > 5) {
      newErrors.rating = "Rating must be between 0 and 5";
    }

    const reviews = parseInt(formData.reviews);
    if (isNaN(reviews) || reviews < 0) {
      newErrors.reviews = "Reviews must be a positive number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const newProduct: Product = {
      id: initialProduct?.id || `c-${Date.now()}`,
      name: formData.name.trim(),
      price: formData.price.startsWith("$") ? formData.price : `$${formData.price}`,
      category: formData.category.trim(),
      description: formData.description.trim(),
      image: formData.image.trim(),
      rating: parseFloat(formData.rating),
      reviews: parseInt(formData.reviews),
    };

    onSave(newProduct);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "",
      description: "",
      image: "",
      rating: "0",
      reviews: "0",
    });
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {isEditing ? "Edit Product" : "Add Product"}
          </h2>
          <button
            onClick={handleClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: "" });
                }}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                  errors.name
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-slate-300 focus:ring-emerald-500"
                } focus:outline-none focus:ring-2`}
                placeholder="Enter product name"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Price *
              </label>
              <input
                type="text"
                value={formData.price}
                onChange={(e) => {
                  setFormData({ ...formData, price: e.target.value });
                  if (errors.price) setErrors({ ...errors, price: "" });
                }}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                  errors.price
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-slate-300 focus:ring-emerald-500"
                } focus:outline-none focus:ring-2`}
                placeholder="99.99 or $99.99"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-rose-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Category * 
              </label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => {
                  setFormData({ ...formData, category: e.target.value });
                  if (errors.category) setErrors({ ...errors, category: "" });
                }}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                  errors.category
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-slate-300 focus:ring-emerald-500"
                } focus:outline-none focus:ring-2`}
                placeholder="Electronics, Clothing, etc."
              />
              {errors.category && (
                <p className="mt-1 text-xs text-rose-600">{errors.category}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  if (errors.description) setErrors({ ...errors, description: "" });
                }}
                rows={3}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                  errors.description
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-slate-300 focus:ring-emerald-500"
                } focus:outline-none focus:ring-2`}
                placeholder="Enter product description"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Image URL *
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => {
                  setFormData({ ...formData, image: e.target.value });
                  if (errors.image) setErrors({ ...errors, image: "" });
                }}
                className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                  errors.image
                    ? "border-rose-500 focus:ring-rose-500"
                    : "border-slate-300 focus:ring-emerald-500"
                } focus:outline-none focus:ring-2`}
                placeholder="https://example.com/image.jpg"
              />
              {errors.image && (
                <p className="mt-1 text-xs text-rose-600">{errors.image}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Rating (0-5)
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={formData.rating}
                  onChange={(e) => {
                    setFormData({ ...formData, rating: e.target.value });
                    if (errors.rating) setErrors({ ...errors, rating: "" });
                  }}
                  className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                    errors.rating
                      ? "border-rose-500 focus:ring-rose-500"
                      : "border-slate-300 focus:ring-emerald-500"
                  } focus:outline-none focus:ring-2`}
                />
                {errors.rating && (
                  <p className="mt-1 text-xs text-rose-600">{errors.rating}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Reviews Count
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.reviews}
                  onChange={(e) => {
                    setFormData({ ...formData, reviews: e.target.value });
                    if (errors.reviews) setErrors({ ...errors, reviews: "" });
                  }}
                  className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 ${
                    errors.reviews
                      ? "border-rose-500 focus:ring-rose-500"
                      : "border-slate-300 focus:ring-emerald-500"
                  } focus:outline-none focus:ring-2`}
                />
                {errors.reviews && (
                  <p className="mt-1 text-xs text-rose-600">{errors.reviews}</p>
                )}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600"
              >
                {isEditing ? "Update Product" : "Add Product"}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
