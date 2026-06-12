"use client";
import { Spinner } from "@/components/ui/spinner";
import { usePosts } from "@/hooks/use-posts";
import Image from "next/image";
import { useParams } from "next/navigation";

const Page = () => {
  const { data, isLoading, isError, error, refetch } = usePosts();
  const productId = useParams()?.["product-id"]?.[0];

  const product = data?.find((post) => post.id === Number(productId));

  if (isLoading) {
    return (
      <div className="w-full py-10 flex items-center justify-center">
        <Spinner className="w-32 h-32"/>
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
