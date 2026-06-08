"use client";

import { type ChangeEvent, useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, Trash2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { uploadImage } from "@/services/uploadImages";

const isImageUrl = (image: string | undefined): image is string => Boolean(image);

interface ImageUploadProps {
    value: string[];
    onChange: (images: string[]) => void;
    multiple?: boolean;
    maxFiles?: number;
    title?: string;
    description?: string;
}

export default function ImageUpload({
    value,
    onChange,
    multiple = false,
    maxFiles,
    title = "Upload Images",
    description = "Select images",
}: ImageUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [replaceIndex, setReplaceIndex] = useState<number | null>(null);
    const [error, setError] = useState("");

    const fileLimit = maxFiles ?? (multiple ? 10 : 1);
    const availableSlots = Math.max(fileLimit - value.length, 0);


    const openFilePicker = (index: number | null = null) => {
        if (isUploading) return;

        setReplaceIndex(index);
        window.setTimeout(() => inputRef.current?.click(), 0);
    };

    const handleSelect = async (e: ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        const isReplacing = replaceIndex !== null;
        const files = isReplacing || !multiple
            ? selectedFiles.slice(0, 1)
            : selectedFiles.slice(0, availableSlots);

        if (!files.length) {
            setReplaceIndex(null);
            e.target.value = "";
            return;
        }

        try {
            setIsUploading(true);
            setError("");

            const data = await uploadImage(
                files,
                multiple && !isReplacing
            );

            const uploadedImages = multiple && !isReplacing
                ? data.images
                : [data.thumbnail, data.images[0]].filter(isImageUrl).slice(0, 1);

            if (!uploadedImages.length) {
                throw new Error("No image URL returned from upload");
            }

            if (isReplacing) {
                onChange(
                    value.map((image, index) =>
                        index === replaceIndex ? uploadedImages[0] : image
                    )
                );
                return;
            }

            if (multiple) {
                onChange([...value, ...uploadedImages].slice(0, fileLimit));
            } else {
                onChange([uploadedImages[0]]);
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : "Image upload failed");
            console.error(error);
        } finally {
            setIsUploading(false);
            setReplaceIndex(null);
            e.target.value = "";
        }
    };

    const removeImage = (index: number) => {
        onChange(
            value.filter((_, i) => i !== index)
        );
    };

    return (
        <Card>
            <CardContent className="p-6">
                <div className="space-y-4">
                    <div>
                        <h3 className="text-xl font-medium">
                            {title}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {value.length < fileLimit && (
                        <div
                            onClick={() => openFilePicker()}
                            className="border-2 border-dashed rounded-xl p-8 cursor-pointer hover:bg-muted/50 transition"
                        >
                            <div className="flex flex-col items-center gap-3">
                                <Upload className="h-8 w-8 text-muted-foreground" />

                                <div className="text-center">
                                    <p className="font-medium">
                                        Click to upload
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        PNG, JPG, WEBP
                                    </p>

                                    <p className="text-xs text-muted-foreground mt-1">
                                        {value.length}/{fileLimit}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {value.length > 0 && (
                        <div className={`${value.length > 1 ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
                            {value.map((image, index) => (
                                <div
                                    key={index}
                                    className="border rounded-xl overflow-hidden">
                                    <div className="relative h-48">
                                        <Image
                                            src={image}
                                            alt={`image-${index}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    <div className="p-2 flex justify-between">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            disabled={isUploading}
                                            onClick={() => openFilePicker(index)}
                                        >
                                            <ImageIcon className="h-4 w-4 mr-2" />
                                            Change
                                        </Button>

                                        {/* <Button
                                            variant="destructive"
                                            size="sm"
                                            disabled={isUploading}
                                            onClick={() =>
                                                removeImage(index)
                                            }
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button> */}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <input
                        ref={inputRef}
                        hidden
                        type="file"
                        accept="image/*"
                        multiple={multiple && replaceIndex === null}
                        onChange={handleSelect}
                    />
                    {error && (
                        <p className="text-sm text-destructive">
                            {error}
                        </p>
                    )}
                    {isUploading && (
                        <p className="text-sm text-muted-foreground">
                            Uploading...
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
