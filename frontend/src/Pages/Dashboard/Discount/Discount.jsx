import { BadgePercent, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";
import { apiClient } from "@/lib/apiClient";
import React from "react";

function Discount() {
  const [discounts, setDiscounts] = React.useState([]);

  React.useEffect(() => {
    let ignore = false;
    apiClient
      .get("/discounts")
      .then((response) => {
        if (!ignore) setDiscounts(response.data || []);
      })
      .catch(() => {
        if (!ignore) setDiscounts([]);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Discounts</h1>
        <Button asChild>
          <Link to="/create-discount">
            <Plus className="mr-2" size={16} /> Create Discount
          </Link>
        </Button>
      </div>

      <Card className="border-0 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
        <CardContent className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
              <BadgePercent className="mr-1" size={14} /> Promotions
            </p>
            <h2 className="text-3xl font-bold">Manage discounts and promotions</h2>
            <p className="max-w-2xl text-sm text-indigo-100">
              Craft discounts that boost conversions while maintaining profitability across products and categories.
            </p>
            <p className="text-xs text-indigo-100/90">Active campaigns in database: {discounts.length}</p>
          </div>
          <Button variant="secondary" asChild>
            <Link to="/create-discount">Launch New Campaign</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default Discount
