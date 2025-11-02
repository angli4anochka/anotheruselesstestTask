import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useProductStore } from '../store/productStore';

interface ProductFormData {
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  brand: string;
  category: string;
}

export default function CreateProductPage() {
  const navigate = useNavigate();
  const { addProduct } = useProductStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>();

  const onSubmit = (data: ProductFormData) => {
    const newProduct = {
      id: Date.now(),
      ...data,
      price: Number(data.price),
      isLiked: false,
      isCustom: true,
    };

    addProduct(newProduct);
    navigate('/products');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-6">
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

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Создать новый товар
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Название *
              </label>
              <input
                id="title"
                type="text"
                {...register('title', {
                  required: 'Название обязательно',
                  minLength: {
                    value: 3,
                    message: 'Название должно содержать не менее 3 символов',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Описание *
              </label>
              <textarea
                id="description"
                rows={4}
                {...register('description', {
                  required: 'Описание обязательно',
                  minLength: {
                    value: 10,
                    message: 'Описание должно содержать не менее 10 символов',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Цена *
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                {...register('price', {
                  required: 'Цена обязательна',
                  min: {
                    value: 0.01,
                    message: 'Цена должна быть больше 0',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.price && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="thumbnail"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                URL изображения *
              </label>
              <input
                id="thumbnail"
                type="url"
                {...register('thumbnail', {
                  required: 'URL изображения обязателен',
                  pattern: {
                    value: /^https?:\/\/.+/,
                    message: 'Введите корректный URL',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.thumbnail && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.thumbnail.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="brand"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Бренд *
              </label>
              <input
                id="brand"
                type="text"
                {...register('brand', {
                  required: 'Бренд обязателен',
                  minLength: {
                    value: 2,
                    message: 'Бренд должен содержать не менее 2 символов',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.brand && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.brand.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Категория *
              </label>
              <input
                id="category"
                type="text"
                {...register('category', {
                  required: 'Категория обязательна',
                  minLength: {
                    value: 2,
                    message: 'Категория должна содержать не менее 2 символов',
                  },
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Создать товар
              </button>
              <Link
                to="/products"
                className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium text-center"
              >
                Отмена
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
