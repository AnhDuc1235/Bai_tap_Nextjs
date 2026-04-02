"use client"

import { useEffect, useState } from "react";
import { getPosts, deletePost, updatePost } from "../_components/post.service";
import Link from "next/link";

type Product = {
  title: string;
  body: string
  id: string;
};

export default function PostList() {
  const [formData, setFormData] = useState<Product>({ id: "", title: "", body: "" });
  const [posts, setPost] = useState<Product[]>([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    (async () => {
      const res = await getPosts()
      const data = res.data.posts
      setPost(data)
    })
      ()
  }, [])

  const handlePopup = (id: string) => {
    setOpen(true)
    const dataPost = posts.find((p) => p.id === id);
    if (dataPost) {
      setFormData(dataPost)
    }
  }

  const handleDelete = async (id: string) => {
    const res = await deletePost(id)
    if (res.status === 200) {
      alert("xóa thành công")
      const newPost = posts.filter((post) => post.id !== id)
      setPost(newPost)
    }
  }

  const handleSubmit = async () => {
    const res = await updatePost(formData.id, formData)
    if (res.status === 200) {
      alert("sửa thành công")
      const newDataPost = posts.map((post) => post.id === formData.id ? formData : post)
      setPost(newDataPost)
      setOpen(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 mt-5">
      {posts.map((post) => (
        <div key={post.id} className="border border-gray-300 p-4 rounded">
          <h1 className="font-bold text-lg mb-1">{post.title}</h1>
          <h2 className="text-gray-700 mb-4">{post.body}</h2>

          <div className="flex gap-3 items-center">
            <Link
              href={`/posts/${post.id}`}
              className="px-4 py-2 bg-blue-500 text-white rounded text-sm"
            >
              xem chi tiết {post.id}
            </Link>

            <button
              onClick={() => handlePopup(post.id)}
              className="px-4 py-2 bg-blue-500 text-white rounded text-sm"
            >
              sửa {post.id}
            </button>

            <button
              onClick={() => handleDelete(post.id)}
              className="px-4 py-2 bg-gray-200 text-black border border-gray-500 rounded text-sm"
            >
              Xóa
            </button>
          </div>
        </div>
      ))}

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded border border-gray-400 w-full max-w-4xl">
            <h3 className="font-bold text-xl mb-4">Sửa bài viết</h3>

            <input
              value={formData.title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setFormData({
                  ...formData,
                  title: e.target.value
                })
              }}
              className="w-full border border-gray-400 p-4 text-lg rounded mb-6 focus:outline-none"
              placeholder="Tiêu đề bài viết"
            ></input>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-6 py-2 bg-gray-200 border border-gray-500 rounded"
              >
                Hủy
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-blue-600 text-white rounded font-bold"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}