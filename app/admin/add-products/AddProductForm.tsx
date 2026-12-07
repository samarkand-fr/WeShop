"use client";

import Button from "@/app/components/Button";
import Heading from "@/app/components/Heading";
import CategoryInput from "@/app/components/inputs/CategoryInput";
import CustomCheckbox from "@/app/components/inputs/CustomCheckbox";
import Input from "@/app/components/inputs/Input";
import SelectColors from "@/app/components/inputs/SelectColors";
import TextArea from "@/app/components/inputs/TextArea";
import { ImageType, UploadedImageType } from "@/types";
import { categories } from "@/utils/categories";
import { colors } from "@/utils/colors";
import { useCallback, useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";

const AddProductForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [images, setImages] = useState<ImageType[] | null>(null);
  const [isProductCreated, setIsProductCreated] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      name: "",
      description: "",
      price: "",
      brand: "",
      category: "",
      inStock: false,
      images: [],
    },
  });

  const setCustomValue = useCallback((id: string, value: any) => {
    setValue(id, value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  }, [setValue]);

  useEffect(() => {
    setCustomValue("images", images);
  }, [images, setCustomValue]);

  useEffect(() => {
    if (isProductCreated) {
      reset();
      setImages(null);
      setIsProductCreated(false);
    }
  }, [isProductCreated, reset]);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setIsLoading(true);

    try {
      if (!data.category) {
        toast.error("Category is not selected");
        return;
      }

      if (!data.images || data.images.length === 0) {
        toast.error("No selected image");
        return;
      }

      const uploadedImages: UploadedImageType[] = [];

      toast("Uploading product images...");

      for (const item of data.images as ImageType[]) {
        if (!item.image) continue;

        const formData = new FormData();
        formData.append("file", item.image);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok || !result.url) {
          throw new Error(result.error || "Image upload failed");
        }

        uploadedImages.push({
          ...item,
          image: result.url,
        });
      }

      if (uploadedImages.length === 0) {
        throw new Error("No images were uploaded");
      }

      const productData = {
        ...data,
        images: uploadedImages,
      };

      await axios.post("/api/product", productData);

      toast.success("Product created successfully");
      setIsProductCreated(true);
      router.refresh();
    } catch (error) {
      console.error("Product creation error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong when creating the product"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const category = watch("category");

  const addImageToState = useCallback((value: ImageType) => {
    setImages((prev) => {
      if (!prev) return [value];
      return [...prev, value];
    });
  }, []);

  const removeImageFromState = useCallback((value: ImageType) => {
    setImages((prev) => {
      if (!prev) return prev;
      return prev.filter((item) => item.color !== value.color);
    });
  }, []);

  return (
    <>
      <Heading title="Add a Product" center />

      <Input
        id="name"
        label="Name"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />

      <Input
        id="price"
        label="Price"
        disabled={isLoading}
        register={register}
        type="number"
        errors={errors}
        required
      />

      <Input
        id="brand"
        label="Brand"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />

      <TextArea
        id="description"
        label="Description"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />

      <CustomCheckbox
        id="inStock"
        register={register}
        label="This product already in stock"
      />

      <div className="w-full font-medium">
        <div className="mb-2 font-semibold">Select Category</div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[50vh] overflow-y-auto">
          {categories.map((item) => {
            if (item.label === "All") return null;

            return (
              <div key={item.label} className="col-span">
                <CategoryInput
                  onclick={(category) =>
                    setCustomValue("category", category)
                  }
                  selected={category === item.label}
                  label={item.label}
                  icon={item.icon}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="w-full flex flex-col flex-wrap gap-4">
        <div>
          <div className="font-bold">
            Select the available product colors and upload them
          </div>
          <div className="text-sm">
            You must upload an image for each selected color.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {colors.map((item, index) => (
            <SelectColors
              key={index}
              item={item}
              addImageToState={addImageToState}
              removeImageFromState={removeImageFromState}
              isProductCreated={isProductCreated}
            />
          ))}
        </div>
      </div>

      <Button
        label={isLoading ? "Uploading..." : "Add Product"}
        onClick={handleSubmit(onSubmit)}
      />
    </>
  );
};

export default AddProductForm;
