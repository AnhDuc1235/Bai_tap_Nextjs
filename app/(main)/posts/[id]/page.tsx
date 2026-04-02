"use client"

import ProductDetail from "../_components/PostDetail";
import { useParams } from "next/navigation";

export default function ProductList() {
  const param = useParams<{id: string}>()
  return (
    <ProductDetail id={param.id}/>
  );
}
