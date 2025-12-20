"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export default function MenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    []
  );
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name")
        .order("name");

      if (!error && data) {
        setCategories(data);
      }
    };

    fetchCategories();
  }, [supabase]);

  useEffect(() => {
    // Fetch products
    const fetchProducts = async () => {
      setLoading(true);
      let query = supabase
        .from("products")
        .select("*, categories(*)")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (selectedCategory) {
        query = query.eq("category_id", selectedCategory);
      }

      const { data, error } = await query;

      if (error) {
        console.error("Error fetching products:", error);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    };

    fetchProducts();

    // Subscribe to real-time changes
    const channel = supabase
      .channel("products-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "products",
        },
        async () => {
          // Refetch products when changes occur (respecting current filter)
          let query = supabase
            .from("products")
            .select("*, categories(*)")
            .eq("is_active", true)
            .order("created_at", { ascending: false });

          if (selectedCategory) {
            query = query.eq("category_id", selectedCategory);
          }

          const { data, error } = await query;
          if (!error && data) {
            setProducts(data);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, selectedCategory]);

  if (loading && products.length === 0 && !selectedCategory) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-b from-green-50 to-amber-50">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent mx-auto" />
          <p className="text-green-800 font-medium">Loading menu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-100 w-full bg-green-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-linear-to-t from-green-900/90 to-transparent" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-lg">
            African Farm
          </h1>
          <p className="text-xl md:text-2xl text-green-50 max-w-2xl font-light drop-shadow-md">
            Authentic, organic, and fresh straight from the heart of Africa to
            your table.
          </p>
          <div className="pt-4">
            <button
              onClick={() =>
                document
                  .getElementById("menu")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Browse Our Harvest
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="menu" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-900 mb-2">
            Fresh Arrivals
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full" />
        </div>

        {/* Category Filter */}
        <div className="mb-10 overflow-x-auto pb-4">
          <div className="flex justify-center min-w-max space-x-2 px-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === null
                  ? "bg-green-800 text-white shadow-md transform scale-105"
                  : "bg-white text-green-800 border border-green-200 hover:bg-green-50 hover:border-green-300"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? "bg-green-800 text-white shadow-md transform scale-105"
                    : "bg-white text-green-800 border border-green-200 hover:bg-green-50 hover:border-green-300"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-2xl shadow-sm border border-green-100 max-w-lg mx-auto">
            <div className="bg-green-50 p-4 rounded-full mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-green-900 mb-2">
              No products found
            </h3>
            <p className="text-green-700">
              There are no products available in this category at the moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden bg-white flex flex-col h-full rounded-2xl"
              >
                <div className="relative h-64 w-full bg-gray-100 overflow-hidden">
                  {product.image_url ? (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-green-50 text-green-300">
                      <svg
                        className="w-20 h-20"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  )}

                  {product.categories && (
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-green-800 backdrop-blur-sm shadow-sm">
                        {product.categories.name}
                      </span>
                    </div>
                  )}
                </div>

                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-bold text-green-900 group-hover:text-amber-600 transition-colors">
                        {product.name}
                      </CardTitle>
                      <p className="text-lg font-semibold text-amber-600 mt-1">
                        ${product.price?.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="grow">
                  <CardDescription className="text-gray-600 text-base leading-relaxed line-clamp-3">
                    {product.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-green-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">African Farm</h3>
              <p className="text-green-200">Bringing the harvest home.</p>
            </div>
            <div className="flex gap-6 text-sm text-green-200">
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
            </div>
          </div>
          <div className="border-t border-green-800 mt-8 pt-8 text-center text-sm text-green-400">
            &copy; {new Date().getFullYear()} African Farm. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
