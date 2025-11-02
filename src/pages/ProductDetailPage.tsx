import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { Product } from '../types/product';
import { useProductStore } from '../store/productStore';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, toggleLike, deleteProduct } = useProductStore();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const productId = Number(id);
    const foundProduct = products.find((p) => p.id === productId);

    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => setProduct({ ...data, isLiked: false }))
        .catch((error) => console.error('Error fetching product:', error));
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Загрузка...</div>
      </div>
    );
  }

  const handleLike = () => {
    toggleLike(product.id);
    setProduct({ ...product, isLiked: !product.isLiked });
  };

  const handleDelete = () => {
    if (confirm('Вы уверены, что хотите удалить этот товар?')) {
      deleteProduct(product.id);
      navigate('/products');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Link
            to="/products"
            className="inline-flex items-center text-blue-600 hover:text-blue-700"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Назад к товарам
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">
                  {product.title}
                </h1>
                <div className="flex gap-2">
                  <button
                    onClick={handleLike}
                    className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                    aria-label={product.isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
                  >
                    <svg
                      className={`w-6 h-6 ${
                        product.isLiked
                          ? 'fill-red-500 text-red-500'
                          : 'fill-none text-gray-400'
                      }`}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={handleDelete}
                    className="p-2 bg-red-50 text-red-500 rounded-full hover:bg-red-100 transition-colors"
                    aria-label="Удалить"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  ${product.price}
                </span>
              </div>

              <p className="text-gray-700 mb-6">{product.description}</p>

              <div className="space-y-3">
                {product.brand && (
                  <div className="flex">
                    <span className="font-semibold text-gray-700 w-24">
                      Бренд:
                    </span>
                    <span className="text-gray-600">{product.brand}</span>
                  </div>
                )}
                {product.category && (
                  <div className="flex">
                    <span className="font-semibold text-gray-700 w-24">
                      Категория:
                    </span>
                    <span className="text-gray-600">{product.category}</span>
                  </div>
                )}
                {product.rating && (
                  <div className="flex items-center">
                    <span className="font-semibold text-gray-700 w-24">
                      Рейтинг:
                    </span>
                    <div className="flex items-center">
                      <span className="text-yellow-500 mr-1">★</span>
                      <span className="text-gray-600">
                        {product.rating.toFixed(1)} / 5
                      </span>
                    </div>
                  </div>
                )}
                {product.stock !== undefined && (
                  <div className="flex">
                    <span className="font-semibold text-gray-700 w-24">
                      Наличие:
                    </span>
                    <span
                      className={
                        product.stock > 0 ? 'text-green-600' : 'text-red-600'
                      }
                    >
                      {product.stock > 0
                        ? `${product.stock} шт. в наличии`
                        : 'Нет в наличии'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
