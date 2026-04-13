import React from "react";
import { ImagePlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { apiClient } from "@/lib/apiClient";

const AddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = React.useState({
    name: "",
    description: "",
    price: "",
    category: "Category 1",
    status: "Draft",
    tags: ""
  });
  const [submitting, setSubmitting] = React.useState(false);

  const submit = async () => {
    setSubmitting(true);
    try {
      await apiClient.post("/products", {
        name: form.name,
        description: form.description,
        price: form.price,
        category: form.category,
        status: form.status,
        tags: form.tags.split(",").map((item) => item.trim()).filter(Boolean),
        sku: `SKU-${Date.now()}`,
        stock: 0,
        variants: []
      });
      navigate("/products");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Add Product</h2>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/products">Cancel</Link>
          </Button>
          <Button type="button" disabled={submitting} onClick={submit}>{submitting ? "Saving..." : "Submit"}</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">General Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="productName" className="text-sm font-medium">Product Name</label>
              <Input id="productName" type="text" placeholder="Type product name here..." value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label htmlFor="productDescription" className="text-sm font-medium">Description</label>
              <textarea
                id="productDescription"
                rows={4}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Type product description here..."
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="productPrice" className="text-sm font-medium">Base Price</label>
                <Input id="productPrice" type="text" placeholder="$99.99" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label htmlFor="discountPercentage" className="text-sm font-medium">Discount Percentage</label>
                <Input id="discountPercentage" type="text" placeholder="20%" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="productCategory" className="text-sm font-medium">Category</label>
              <select id="productCategory" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
                <option>Select a category...</option>
                <option>Category 1</option>
                <option>Category 2</option>
                <option>Category 3</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="productStatus" className="text-sm font-medium">Status</label>
              <select id="productStatus" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}>
                <option>Draft</option>
                <option>Published</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="productTags" className="text-sm font-medium">Tags</label>
              <Input id="productTags" type="text" placeholder="new, sale, premium" value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} />
            </div>
            <button
              type="button"
              className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed p-6 text-sm text-muted-foreground transition hover:border-primary hover:text-foreground"
            >
              <ImagePlus className="mb-2 text-primary" size={20} />
              Add Product Image
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddProduct;
