import { useEffect, useMemo, useState } from "react";
import { Edit, Eye, Plus, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import EmptyState from "@/Components/ui/empty-state";
import { Input } from "@/Components/ui/input";
import { apiClient } from "@/lib/apiClient";

const rowsPerPage = 5;

function Category() {
  const [searchInput, setSearchInput] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [category, setCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    apiClient
      .get(`/categories?search=${encodeURIComponent(searchInput)}`)
      .then((response) => {
        if (!ignore) setCategory(response.data || []);
      })
      .catch(() => {
        if (!ignore) setCategory([]);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [searchInput]);

  const filteredCategory = useMemo(
    () => category.filter((item) => item.name.toLowerCase().includes(searchInput.toLowerCase())),
    [category, searchInput]
  );

  const totalPages = Math.max(1, Math.ceil(filteredCategory.length / rowsPerPage));
  const currentCategory = filteredCategory.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <CardTitle className="text-xl">Categories</CardTitle>
        <Button asChild>
          <Link to="/add-category">
            <Plus className="mr-2" size={16} /> Add Category
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search category..."
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {loading ? (
          <p className="text-sm text-muted-foreground">Loading categories...</p>
        ) : currentCategory.length === 0 ? (
          <EmptyState title="No categories found" description="Search with a different category keyword." />
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Sold</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Added</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentCategory.map((item) => (
                  <tr key={item.id} className="border-t transition-colors hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{item.name}</td>
                    <td className="px-4 py-3">{item.sold}</td>
                    <td className="px-4 py-3">{item.stock}</td>
                    <td className="px-4 py-3">{item.added}</td>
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
            Showing {currentCategory.length} of {filteredCategory.length} categories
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
  );
}

export default Category;
