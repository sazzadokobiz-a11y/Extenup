import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data";
import ProductDetails from "@/components/sections/ProductDetails";


interface PageProps {
    params: Promise<{ slug: string }>;
}

// Generate static params for all products (optional but good for SSG later)
export async function generateStaticParams() {
    return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps) {
    const { slug } = await params;
    const product = PRODUCTS.find((p) => p.slug === slug);
    return {
        title: product ? `${product.name} | Fashion T-Shirts` : "Product Not Found",
    };
}

export default async function ProductPage({ params }: PageProps) {
    const { slug } = await params;
    const product = PRODUCTS.find((p) => p.slug === slug);

    if (!product) notFound();

    

    return <ProductDetails product={product} />;
}
