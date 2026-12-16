import React, { useEffect, useId, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

import { fetchComponents, fetchCategories, likeComponent } from "../api";
import {
  CategoryIcon,
  ComponentGrid,
  PageHeading,
} from "@/components/ui/atomic/shared";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import type { Category, LikeBody, UIComponent } from "@/types";

type FilterKey = "category" | "tag" | "sort";

function Filters({
  categories,
  tags,
  counts,
  total,
  category,
  selectedTags,
  sort,
  onChange,
}: {
  categories: Category[];
  tags: string[];
  counts: Record<string, number>;
  total: number;
  category: string;
  selectedTags: string[];
  sort: string;
  onChange: (key: FilterKey, value: string) => void;
}) {
  // Filters is rendered twice (desktop sidebar + mobile drawer), so ids must be unique
  const sortId = useId();

  return (
    <div className="filters">
      <div className="filter-heading">
        <h2>Filters</h2>
        <SlidersHorizontal size={16} />
      </div>

      <h3>Category</h3>
      <button
        type="button"
        className={`filter-option ${!category ? "selected" : ""}`}
        aria-pressed={!category}
        onClick={() => onChange("category", "")}
      >
        <CategoryIcon id="all" size={17} />
        All components<span>{total}</span>
      </button>
      {categories.map((item) => (
        <button
          type="button"
          key={item._id}
          className={`filter-option ${category === item._id ? "selected" : ""}`}
          aria-pressed={category === item._id}
          onClick={() => onChange("category", item._id)}
        >
          <CategoryIcon id={item.name.toLowerCase()} size={17} />
          {item.name}
          <span>{counts[item._id] ?? 0}</span>
        </button>
      ))}

      {tags.length > 0 && (
        <>
          <h3>Tags</h3>
          <div className="filter-tags">
            {tags.map((item) => (
              <button
                type="button"
                key={item}
                className={`tag-chip ${selectedTags.includes(item) ? "selected" : ""}`}
                aria-pressed={selectedTags.includes(item)}
                onClick={() => onChange("tag", item)}
              >
                {item}
              </button>
            ))}
          </div>
        </>
      )}

      <label className="sort-label" htmlFor={sortId}>
        Sort by
      </label>
      <select
        id={sortId}
        value={sort}
        onChange={(event) => onChange("sort", event.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="popular">Most Popular</option>
        <option value="views">Most Viewed</option>
      </select>
    </div>
  );
}

const Components: React.FC = () => {
  const [components, setComponents] = useState<UIComponent[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("newest");

  // The selected category lives in the URL, so /components?category=<id> links work
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";

  const userId = localStorage.getItem("Id") || "";

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        const [componentsRes, categoriesRes] = await Promise.all([
          fetchComponents(userId),
          fetchCategories(),
        ]);
        if (cancelled) return;
        setComponents(componentsRes.data);
        setCategories(categoriesRes.data);
      } catch {
        if (!cancelled) {
          setError("Failed to fetch data. Please try again later.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const availableTags = useMemo(
    () =>
      Array.from(new Set(components.flatMap((c) => c.tags ?? []))).sort(),
    [components]
  );

  const counts = useMemo(
    () =>
      components.reduce<Record<string, number>>((acc, c) => {
        acc[c.category._id] = (acc[c.category._id] ?? 0) + 1;
        return acc;
      }, {}),
    [components]
  );

  const term = searchTerm.trim().toLowerCase();

  const sortedComponents = useMemo(() => {
    const filtered = components.filter((c) => {
      const matchesSearch =
        !term ||
        c.title.toLowerCase().includes(term) ||
        c.description?.toLowerCase().includes(term);
      const matchesCategory = category ? c.category._id === category : true;
      const matchesTags = selectedTags.every((tag) => c.tags?.includes(tag));
      return matchesSearch && matchesCategory && matchesTags;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "popular") return b.likes.length - a.likes.length;
      if (sortBy === "views") return b.views - a.views;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [components, term, category, selectedTags, sortBy]);

  const change = (key: FilterKey, value: string) => {
    if (key === "category") {
      setParams(value ? { category: value } : {}, { replace: true });
    } else if (key === "tag") {
      setSelectedTags((prev) =>
        prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
      );
    } else {
      setSortBy(value);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedTags([]);
    setParams({}, { replace: true });
  };

  const hasFilters = Boolean(category || selectedTags.length || term);

  const handleLike = async (likeBody: LikeBody) => {
    try {
      const response = await likeComponent(likeBody);
      const updated = response.data.component;
      setComponents((prev) =>
        prev.map((c) =>
          c._id === likeBody.componentId
            ? { ...c, likes: updated.likes, liked: updated.liked }
            : c
        )
      );
    } catch (err) {
      console.error("Error liking component:", err);
    }
  };

  const filtersProps = {
    categories,
    tags: availableTags,
    counts,
    total: components.length,
    category,
    selectedTags,
    sort: sortBy,
    onChange: change,
  };

  return (
    <div className="container page">
      <PageHeading
        eyebrow="THE COLLECTION"
        title="UI Components"
        subtitle="Browse our collection of beautiful UI components for your next project"
      />

      <div className="browse-layout">
        <aside className="desktop-filters">
          <Filters {...filtersProps} />
        </aside>

        <div className="browse-results">
          <div className="results-heading">
            <p>
              Showing <strong>{sortedComponents.length}</strong>{" "}
              {sortedComponents.length === 1 ? "component" : "components"}
            </p>

            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 opacity-60"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search components"
                placeholder="Search components..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-9 w-full rounded-md border bg-transparent pl-9! pr-3 text-sm"
              />
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="filter-drawer-button">
                  <SlidersHorizontal />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="overflow-y-auto">
                <SheetTitle>Filter components</SheetTitle>
                <SheetDescription>Find your perfect component.</SheetDescription>
                <Filters {...filtersProps} />
              </SheetContent>
            </Sheet>

            <Button
              variant="default"
              onClick={clearFilters}
              className={hasFilters ? "" : "invisible"}
            >
              Clear filters
            </Button>
          </div>

          {loading ? (
            <p role="status">Loading components...</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : sortedComponents.length ? (
            <ComponentGrid items={sortedComponents} onLike={handleLike} />
          ) : (
            <div className="empty-state">
              <SlidersHorizontal />
              <h2>No components found</h2>
              <p>Try another category or remove a tag.</p>
              <Button onClick={clearFilters}>Reset filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Components;