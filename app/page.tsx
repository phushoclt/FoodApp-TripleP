"use client";

import { useState, useMemo } from "react";
import Header from "@/components/Header";
import CategoryFilter from "@/components/CategoryFilter";
import FoodCard from "@/components/FoodCard";
import { FOOD_ITEMS } from "@/lib/data";
import { useSearch } from "@/context/SearchContext";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const { searchQuery } = useSearch();

  const filteredItems = useMemo(() => {
    let filtered = FOOD_ITEMS;

    // Filter by category
    if (selectedCategory !== "Tất cả") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-64 md:h-80 bg-gradient-to-r from-orange-500 to-orange-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Đặt đồ ăn ngon, giao hàng nhanh
          </h1>
          <p className="text-xl md:text-2xl opacity-90">
            Hơn 1000+ món ăn đang chờ bạn khám phá
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Food Grid */}
      <section className="container mx-auto px-4 pb-12">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Không tìm thấy món ăn nào. Vui lòng thử lại!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

