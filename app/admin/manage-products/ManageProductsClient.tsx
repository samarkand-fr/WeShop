"use client";

import { Product } from "@prisma/client";
import { formatPrice } from "@/utils/formatPrice";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  MdCached,
  MdClass,
  MdDelete,
  MdDone,
  MdRemoveRedEye,
} from "react-icons/md";
import Status from "@/app/components/Status";
import ActionBtn from "@/app/components/ActionBtn";
import { useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Heading from "@/app/components/Heading";

interface ManageProductsClientProps {
  products: Product[];
}

interface ProductImage {
  image?: string;
}

const ManageProductsClient: React.FC<ManageProductsClientProps> = ({
  products,
}) => {
  const router = useRouter();

  const rows = products.map((product) => ({
    id: product.id,
    name: product.name,
    price: formatPrice(product.price),
    category: product.category,
    brand: product.brand,
    inStock: product.inStock,
    images: product.images as ProductImage[],
  }));

  const handleToggleStock = useCallback(
    async (id: string, inStock: boolean) => {
      try {
        await axios.put("/api/product", {
          id,
          inStock: !inStock,
        });

        toast.success("Product status changed");
        router.refresh();
      } catch (error) {
        console.error("Stock update error:", error);
        toast.error("Unable to update product status");
      }
    },
    [router]
  );


const handleDelete = useCallback(
  async (id: string, images: ProductImage[]) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product and its images?"
    );

    if (!confirmed) return;

    try {
      toast.loading("Deleting product...", {
        id: "delete-product",
      });

      // First, delete the product and its reviews from MongoDB.
      await axios.delete(`/api/product/${id}`);

      // Then, delete its Cloudinary images.
      const imageUrls = images
        .map((item) => item.image)
        .filter(
          (image): image is string =>
            typeof image === "string" &&
            image.startsWith("https://res.cloudinary.com/")
        );

      if (imageUrls.length > 0) {
        const response = await fetch("/api/upload/delete", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ images: imageUrls }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error ||
              "Product deleted, but Cloudinary images could not be deleted."
          );
        }
      }

      toast.success("Product and images deleted successfully", {
        id: "delete-product",
      });

      router.refresh();
    } catch (error) {
      console.error("Product deletion error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "An error occurred while deleting the product",
        { id: "delete-product" }
      );

      router.refresh();
    }
  },
  [router]
);

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 220,
    },
    {
      field: "name",
      headerName: "Name",
      width: 220,
    },
    {
      field: "price",
      headerName: "Price (USD)",
      width: 120,
      renderCell: (params) => (
        <div className="font-bold text-slate-800">
          {params.row.price}
        </div>
      ),
    },
    {
      field: "category",
      headerName: "Category",
      width: 120,
    },
    {
      field: "brand",
      headerName: "Brand",
      width: 120,
    },
    {
      field: "inStock",
      headerName: "In Stock",
      width: 140,
      renderCell: (params) => (
        <div className="font-bold text-slate-800">
          {params.row.inStock ? (
            <Status
              text="in stock"
              icon={MdDone}
              bg="bg-teal-200"
              color="text-teal-700"
            />
          ) : (
            <Status
              text="out of stock"
              icon={MdClass}
              bg="bg-rose-200"
              color="text-rose-700"
            />
          )}
        </div>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 200,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex justify-between gap-4 w-full">
          <ActionBtn
            icon={MdCached}
            onClick={() =>
              handleToggleStock(params.row.id, params.row.inStock)
            }
          />

          <ActionBtn
            icon={MdDelete}
            onClick={() =>
              handleDelete(params.row.id, params.row.images)
            }
          />

          <ActionBtn
            icon={MdRemoveRedEye}
            onClick={() => router.push(`/product/${params.row.id}`)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-[1150px] m-auto text-xl">
      <div className="mt-8 mb-4">
        <Heading title="Manage Products" center />
      </div>

      <div style={{ height: 600, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 9 },
            },
          }}
          pageSizeOptions={[9, 20]}
          checkboxSelection
          disableRowSelectionOnClick
        />
      </div>
    </div>
  );
};

export default ManageProductsClient;
