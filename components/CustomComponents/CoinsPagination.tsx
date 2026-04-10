"use client";
import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useRouter } from "next/navigation";
import { buildPageNumbers, cn, ELLIPSIS } from "@/lib/utils";

export default function CoinsPagination({
  currentPage,
  totalPages,
  hasMorePages,
}: Pagination) {
  const router = useRouter();
  const handlePageChange = (page: number) => {
    router.push(`/coins?page=${page}`);
  };
  const pageNumbers = buildPageNumbers(currentPage, totalPages);
  const isLastPage = !hasMorePages || currentPage === totalPages;
  return (
    <Pagination id="coins-pagination">
      <PaginationContent className="pagination-content">
        <PaginationItem className="pagination-control prev">
          <PaginationPrevious
            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
            className={
              currentPage === 1 ? "control-disabled" : "control-buttton"
            }
            href="#"
          />
        </PaginationItem>
        <div className="pagination-pages">
          {pageNumbers.map((page, idx) => (
            <PaginationItem key={idx}>
              {page === ELLIPSIS ? (
                <span className="ellipsis">...</span>
              ) : (
                <PaginationLink className={cn('page-link',{
                    'page-link-active':currentPage === page
                })} onClick={()=>handlePageChange(page)} href="#">{page}</PaginationLink>
              )}
            </PaginationItem>
          ))}
        </div>

        <PaginationItem className="pagination-control next">
          <PaginationNext
            href="#"
            onClick={() => !isLastPage && handlePageChange(currentPage + 1)}
            className={isLastPage ? "control-disabled" : "control-buttton"}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
