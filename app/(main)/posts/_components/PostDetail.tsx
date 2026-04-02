"use client"

import { useEffect, useState } from "react";
import { getDetailPosts } from "../_components/post.service";
import Link from "next/link";

type Product = {
  title: string;
  body: string
  id: number;
};
export default function PostDetail({ id }: { id: string }) {
  const [detailPost, getDetailPost] = useState<Product | null>(null)
  useEffect(() => {
    (async () => {
      const res = await getDetailPosts(id)
      const data = res.data
      getDetailPost(data)
      console.log(res);

    })
      ()
  }, [])
  return (
    <div className="p-6">
      <div
        key={detailPost?.id}
        className="border border-black p-6 rounded"
      >
        <h1 className="font-bold text-2xl mb-2">{detailPost?.title}</h1>
        <h2 className="text-gray-700 text-lg mb-6">{detailPost?.body}</h2>

        <Link
          href={`/posts`}
          className="px-6 py-2 bg-gray-500 text-white rounded border font-bold"
        >
          back
        </Link>
      </div>
    </div>
  );
}
