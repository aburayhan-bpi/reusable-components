import {
  ArrowDownIcon,
  ArrowUpIcon,
  ClockIcon,
  FireIcon,
  StarIcon,
} from "@heroicons/react/20/solid";
import { useState } from "react";
import { SortMenu } from "../components/SortMenu";
import type { SortOption } from "../interfaces/globalTypes";

const SortComp = () => {
  const [sortOptions] = useState<SortOption[]>([
    {
      name: "Most Popular",
      value: "popular",
      current: true,
      icon: <FireIcon className="h-4 w-4" />,
    },
    {
      name: "Best Rating",
      value: "rating",
      current: false,
      icon: <StarIcon className="h-4 w-4" />,
    },
    {
      name: "Newest",
      value: "newest",
      current: false,
      icon: <ClockIcon className="h-4 w-4" />,
    },
    {
      name: "Price: Low to High",
      value: "price-asc",
      current: false,
      icon: <ArrowUpIcon className="h-4 w-4" />,
    },
    {
      name: "Price: High to Low",
      value: "price-desc",
      current: false,
      icon: <ArrowDownIcon className="h-4 w-4" />,
    },
  ]);

  return (
    <div>
      <div className="p-6">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-xl font-semibold text-gray-800">
            Product Filters
          </h1>

          <div className="flex items-center gap-4">
            <SortMenu
              options={sortOptions}
              onSelect={(value) => console.log("Selected:", value)}
              buttonLabel="Sort By"
              align="left"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortComp;
