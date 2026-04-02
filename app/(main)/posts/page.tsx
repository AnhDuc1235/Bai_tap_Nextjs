import ProductList from "./_components/PostList";
export const metadata = {
  title: "Sản phẩm",
};
type Props = {
  searchParams: Promise<{ status: string }>;
};
export default async function ProductsPage({ searchParams }: Props) {
  const { status } = await searchParams;
  return (
    <div>
      <h1 className="text-3xl font-bold">Posts</h1>
      <ProductList />
    </div>
  );
}
