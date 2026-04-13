import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { apiClient } from "@/lib/apiClient";

const cardData = [
  { id: 1, name: "Fixed Discount" },
  { id: 2, name: "Percentage Discount" },
  { id: 3, name: "Free Shipping" },
  { id: 4, name: "Price Discount" },
];


function CreateDiscount() {
  const [selectedType, setSelectedType] = useState(cardData[0].name);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    code: "",
    name: "",
    value: "",
    appliesTo: "All Products",
    duration: "",
    usageLimit: ""
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiClient.post("/discounts", {
        code: form.code,
        name: form.name,
        type: selectedType,
        value: form.value,
        appliesTo: form.appliesTo,
        durationEndDate: form.duration,
        usageLimit: form.usageLimit
      });
      navigate("/discount");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Create Discount</h1>
        <Button variant="outline" asChild>
          <Link to="/discount">Back</Link>
        </Button>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Discount Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="dis-code" className="text-sm font-medium">Discount Code</label>
              <Input type="text" id="dis-code" placeholder="SHIPFREE20" value={form.code} onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label htmlFor="dis-name" className="text-sm font-medium">Discount Name</label>
              <Input type="text" id="dis-name" placeholder="Free Shipping" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Discount Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-4">
              {cardData.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setSelectedType(item.name)}
                  className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                    selectedType === item.name ? "border-primary bg-primary/10 text-foreground" : "text-muted-foreground hover:border-primary"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="dis-value" className="text-sm font-medium">Discount Value</label>
                <Input type="text" id="dis-value" placeholder="Amount" value={form.value} onChange={(e) => setForm((p) => ({ ...p, value: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label htmlFor="dis-apply" className="text-sm font-medium">Applies To</label>
                <select id="dis-apply" className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={form.appliesTo} onChange={(e) => setForm((p) => ({ ...p, appliesTo: e.target.value }))}>
                  <option>All Products</option>
                  <option>Specific Category</option>
                  <option>Specific Product</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="dis-duration" className="text-sm font-medium">Duration End Date</label>
                <Input type="date" id="dis-duration" value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <label htmlFor="dis-limit" className="text-sm font-medium">Usage Limit</label>
                <Input type="text" id="dis-limit" placeholder="Amount of uses" value={form.usageLimit} onChange={(e) => setForm((p) => ({ ...p, usageLimit: e.target.value }))} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" asChild>
            <Link to="/discount">Cancel</Link>
          </Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save Discount"}</Button>
        </div>
      </form>
      </div>
  )
}

export default CreateDiscount
