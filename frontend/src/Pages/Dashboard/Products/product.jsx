import { useEffect, useMemo, useState } from "react";
import { Edit, Eye, Plus, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";

import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import EmptyState from "@/Components/ui/empty-state";
import { Input } from "@/Components/ui/input";
import { apiClient } from "@/lib/apiClient";

const rowsPerPage = 6;
const statusOptions = ["All", "Published", "Low Stock", "Out of Stock", "Draft"];

function Product() {
  const [searchInput, setSearchInput] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    apiClient
      .get(`/products?search=${encodeURIComponent(searchInput)}&status=${encodeURIComponent(selectedStatus)}&date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!ignore) setProducts(response.data || []);
      })
      .catch(() => {
        if (!ignore) setProducts([]);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [searchInput, selectedStatus, selectedDate]);

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchInput.toLowerCase());
        const matchesStatus = selectedStatus === "All" || product.status === selectedStatus;
        const matchesDate = !selectedDate || format(new Date(product.added), "yyyy-MM-dd") === selectedDate;
        return matchesSearch && matchesStatus && matchesDate;
      }),
    [products, searchInput, selectedStatus, selectedDate]
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / rowsPerPage));
  const currentProducts = filteredProducts.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const statusVariant = (status) => {
    if (status === "Published") return "default";
    if (status === "Low Stock") return "secondary";
    return "outline";
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <CardTitle className="text-xl">Products</CardTitle>
          <Button asChild>
            <Link to="/add-product">
              <Plus className="mr-2" size={16} /> Add Product
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
            <select
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {loading ? (
            <p className="text-sm text-muted-foreground">Loading products...</p>
          ) : currentProducts.length === 0 ? (
            <EmptyState title="No products found" description="Try a different status, date, or product name." />
          ) : (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">SKU</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Added</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentProducts.map((product) => (
                    <tr key={product.id} className="border-t transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium">
                        {product.name}
                        <p className="text-xs text-muted-foreground">{(product.variants || []).length} variants</p>
                      </td>
                      <td className="px-4 py-3">{product.sku}</td>
                      <td className="px-4 py-3">{product.category}</td>
                      <td className="px-4 py-3">{product.stock}</td>
                      <td className="px-4 py-3">{product.price}</td>
                      <td className="px-4 py-3">
                        <Badge variant={statusVariant(product.status)}>{product.status}</Badge>
                      </td>
                      <td className="px-4 py-3">{product.added}</td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2 text-muted-foreground">
                          <button type="button" className="rounded p-1 hover:bg-muted hover:text-foreground"><Edit size={16} /></button>
                          <button type="button" className="rounded p-1 hover:bg-muted hover:text-foreground"><Eye size={16} /></button>
                          <button type="button" className="rounded p-1 hover:bg-muted hover:text-red-500"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {currentProducts.length} of {filteredProducts.length} products
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>
                Previous
              </Button>
              <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Product;
