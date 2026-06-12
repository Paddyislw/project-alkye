"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { usePosts } from "@/hooks/use-posts";
import Image from "next/image";
import { useParams } from "next/navigation";

const Page = () => {
  const { data, isLoading, isError, error, refetch } = usePosts();
  const productId = useParams()?.["product-id"]?.[0];

  const product = data?.find((post) => post.id === Number(productId));

  if (isLoading) {
    return (
      <div className="flex flex-col gap-25">
        <Skeleton className="w-full h-100 rounded-none bg-gray-200" />
        <div className="flex flex-col gap-11 items-start mx-auto px-17.5 sm:px-25 md:px-30 lg:px-50 pb-25 w-full">
          <Skeleton className="h-10 w-36 rounded-full bg-gray-200" />
          <Skeleton className="h-12 w-3/4 bg-gray-200" />
          <div className="flex flex-col gap-3 w-full">
            <Skeleton className="h-6 w-full bg-gray-200" />
            <Skeleton className="h-6 w-full bg-gray-200" />
            <Skeleton className="h-6 w-2/3 bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return <div className="text-center w-full flex items-center justify-center text-red-50 py-10">Error: {error?.message}</div>;
  }

  if (!product) {
    return <div className="text-center w-full flex items-center justify-center py-10">Product not found</div>;
  }

  const {
    content,
    image_url,
    prompt,
    short_description,
  } = product;

  return (
    <div className="flex flex-col gap-25">
      <Image
        height={1000}
        width={100000}
        className="w-full animate-fade-in"
        src={image_url}
        alt={prompt}
      />
      <div
        className="flex flex-col gap-[44px] items-start mx-auto px-[70px] sm:px-[100px] md:px-[120px] lg:px-[200px] pb-[100px] animate-fade-in-up"
        style={{ animationDelay: "150ms" }}
      >
        <button className="bg-black text-white rounded-full py-2.5 px-10 transition-all duration-200 hover:bg-gray-300 hover:text-black hover:scale-105 font-soehne-buch">
          {prompt}
        </button>
        <p className="text-base sm:text-lg md:text-xl lg:text-[45px] font-bold text-bla font-soehne-dreiviertelfett">
          {short_description}
        </p>
        <p className="text-xs sm:text-sm md:text-base lg:text-[32px] font-[500] font-soehne-kraftig">
          {content}
        </p>
      </div>
    </div>
  );
};

export default Page;
