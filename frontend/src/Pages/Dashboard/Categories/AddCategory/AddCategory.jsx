import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { apiClient } from "@/lib/apiClient";

const AddCategory = () => {
    const navigate = useNavigate();
    const [image, setImage] = useState(null);
    const fileInputRef = useRef(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleAddImageClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = async () => {
      setSubmitting(true);
      try {
        await apiClient.post("/categories", {
          name,
          description,
          sold: "$0.00",
          stock: 0,
          image: image || ""
        });
        navigate("/categories");
      } finally {
        setSubmitting(false);
      }
    };

    return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Add Category</h2>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link to="/categories">Cancel</Link>
              </Button>
              <Button type="button" onClick={submit} disabled={submitting}>{submitting ? "Saving..." : "Submit"}</Button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Thumbnail</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {image ? (
                  <img src={image} alt="Uploaded" className="h-48 w-full rounded-lg object-cover" />
                ) : (
                  <button
                    type="button"
                    onClick={handleAddImageClick}
                    className="flex h-48 w-full flex-col items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground hover:border-primary"
                  >
                    <ImagePlus className="mb-2 text-primary" size={20} />
                    Click to upload image
                  </button>
                )}
                <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">General Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="categoryName" className="text-sm font-medium">Category Name</label>
                  <Input id="categoryName" type="text" placeholder="Type category name here..." value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="categoryDescription" className="text-sm font-medium">Description</label>
                  <textarea
                    id="categoryDescription"
                    rows={5}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    placeholder="Type category description here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

    );
}

export default AddCategory;
