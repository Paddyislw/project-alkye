"use client";

import { usePosts } from "@/hooks/use-posts";
import { Skeleton } from "@/components/ui/skeleton";
import ErrorState from "@/components/states/ErrorState";
import EmptyState from "@/components/states/EmptyState";
import Link from "next/link";

export default function Home() {
  const { data, isLoading, isError, error, refetch } = usePosts();

  return (
    <main className="flex-1 py-10 bg-[#F4F4F4]">
      {isLoading ? (
        <div className="carousel flex flex-row gap-10 overflow-x-auto snap-x snap-mandatory px-10 pb-4">
          <Skeleton className="h-[1000px] w-[1000px] rounded-[71px] bg-gray-200" />
          <Skeleton className="h-[1000px] w-[1000px] rounded-[71px] bg-gray-200" />
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : !data || data.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="carousel flex flex-row gap-10 overflow-x-auto snap-x snap-mandatory px-10 sm:px-12 md:px-16 lg:px-20 py-4">
          {data.map((post, index) => (
            <ProductCard
              key={post.id}
              ctaBtnTxt={post.prompt}
              title={post.title}
              imageBackground={post.image_url}
              productId={post.id}
              index={index}
            />
          ))}
        </div>
      )}
    </main>
  );
}

const ProductCard = ({
  ctaBtnTxt,
  title,
  imageBackground,
  productId,
  index,
}: {
  ctaBtnTxt: string;
  title: string;
  imageBackground: string;
  productId: number;
  index: number;
}) => {
  return (
    <div
      className="snap-start shrink-0 w-[90vw] h-[90vw] lg:w-[1000px] lg:h-[1000px] rounded-[4vw] lg:rounded-[71px] bg-cover bg-center py-[9.5vw] px-[6.9vw] lg:py-[95px] lg:px-[69px] transition-transform duration-300 hover:scale-[1.02] animate-fade-in-up"
      style={{
        backgroundImage: `url(${imageBackground})`,
        animationDelay: `${index * 120}ms`,
      }}
    >
      <div className="flex flex-col gap-[7px] items-start">
        <Link href={"/" + productId}>
          <button className="bg-black text-white rounded-full py-2.5 px-10 transition-all duration-200 hover:bg-gray-300 hover:text-black font-soehne-buch">
            {ctaBtnTxt}
          </button>
        </Link>
        <p className="text-[32px] font-medium text-white font-soehne-kraftig">
          {title}
        </p>
      </div>
    </div>
  );
};
