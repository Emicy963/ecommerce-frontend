import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FiSave, FiArrowLeft, FiUpload, FiX, FiImage } from "react-icons/fi";
import { toast } from "react-toastify";
import {
  createProduct,
  updateProduct,
  getProductBySlug,
  getCategories,
} from "../../services/productService";
import { getErrorMessage } from "../../services/api";

// Tamanho máximo permitido para a imagem: 5MB
const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export default function ProductForm() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditing = !!slug;
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loadingProduct, setLoadingProduct] = useState(isEditing);

  // Estado da imagem
  const [imageFile, setImageFile] = useState(null);       // File selecionado pelo usuário
  const [imagePreview, setImagePreview] = useState(null); // URL para exibir no <img>
  const [existingImage, setExistingImage] = useState(null); // URL da imagem já salva no servidor

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      price: "",
      stock_quantity: "",
      in_stock: true,
      category: "",
    },
  });

  // ==========================================
  // CARREGAR DADOS
  // ==========================================
  useEffect(() => {
    loadCategories();
    if (isEditing) {
      loadProduct();
    }
  }, [slug]);

  // Liberar URL de objeto ao desmontar ou trocar imagem
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Erro ao carregar categorias:", error);
    }
  };

  const loadProduct = async () => {
    try {
      setLoadingProduct(true);
      const product = await getProductBySlug(slug);

      setValue("name", product.name);
      setValue("description", product.description || "");
      setValue("price", product.price);
      setValue("stock_quantity", product.stock_quantity);
      setValue("in_stock", product.in_stock);
      setValue("category", product.category);

      // Guardar a imagem existente para exibir no preview
      if (product.image) {
        setExistingImage(product.image);
        setImagePreview(product.image);
      }
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
      navigate("/seller/products");
    } finally {
      setLoadingProduct(false);
    }
  };

  // ==========================================
  // HANDLERS DE IMAGEM
  // ==========================================

  /**
   * Valida e processa o arquivo selecionado.
   */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validar tipo
    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Formato inválido. Use JPG, PNG, WEBP ou GIF.");
      return;
    }

    // Validar tamanho
    if (file.size > MAX_FILE_SIZE_BYTES) {
      toast.error(`A imagem deve ter no máximo ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    // Liberar URL anterior se for blob
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  /**
   * Remove a imagem selecionada.
   * Se estava editando e havia imagem existente, volta a exibi-la.
   */
  const handleRemoveImage = () => {
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);

    if (existingImage) {
      // Ao editar: volta a mostrar a imagem já salva
      setImagePreview(existingImage);
    } else {
      setImagePreview(null);
    }

    // Limpar o input de arquivo para permitir selecionar o mesmo arquivo novamente
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==========================================
  // SUBMIT
  // ==========================================
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const productData = {
        ...data,
        price: parseFloat(data.price),
        stock_quantity: parseInt(data.stock_quantity),
        category: parseInt(data.category),
        // Inclui o File se um novo foi selecionado; caso contrário null
        // (buildProductFormData no service ignora null e strings de URL)
        image: imageFile || null,
      };

      if (isEditing) {
        await updateProduct(slug, productData);
        toast.success("Produto atualizado com sucesso!");
      } else {
        await createProduct(productData);
        toast.success("Produto criado com sucesso!");
      }

      navigate("/seller/products");
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOADING STATE
  // ==========================================
  if (loadingProduct) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/seller/products")}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <FiArrowLeft className="w-5 h-5 mr-2" />
            Voltar para Produtos
          </button>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isEditing ? "Editar Produto" : "Adicionar Produto"}
          </h1>
          <p className="text-gray-600">
            {isEditing
              ? "Atualize as informações do produto"
              : "Preencha os dados do novo produto"}
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="card space-y-6">

            {/* ==========================================
                CAMPO DE IMAGEM
            ========================================== */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imagem do Produto
              </label>

              {/* Área de Upload / Preview */}
              <div className="flex flex-col sm:flex-row gap-6 items-start">

                {/* Preview da Imagem */}
                <div className="relative w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center">
                  {imagePreview ? (
                    <>
                      <img
                        src={imagePreview}
                        alt="Preview do produto"
                        className="w-full h-full object-cover"
                      />
                      {/* Botão de remover — só aparece se houver um arquivo novo selecionado */}
                      {imageFile && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute top-2 right-2 w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-md"
                          title="Remover imagem selecionada"
                        >
                          <FiX className="w-4 h-4" />
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="text-center p-4">
                      <FiImage className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                      <p className="text-xs text-gray-400">Sem imagem</p>
                    </div>
                  )}
                </div>

                {/* Controles de Upload */}
                <div className="flex-1 space-y-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleImageChange}
                    className="hidden"
                    id="image-upload"
                  />

                  <label
                    htmlFor="image-upload"
                    className="btn-secondary flex items-center gap-2 w-full sm:w-auto cursor-pointer justify-center"
                  >
                    <FiUpload className="w-4 h-4" />
                    {imageFile
                      ? "Trocar Imagem"
                      : isEditing && existingImage
                        ? "Alterar Imagem"
                        : "Selecionar Imagem"}
                  </label>

                  {/* Informações sobre o arquivo selecionado */}
                  {imageFile && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                      <span className="text-green-600">✓</span>
                      <span className="truncate max-w-[200px]">{imageFile.name}</span>
                      <span className="text-gray-400 flex-shrink-0">
                        ({(imageFile.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    </div>
                  )}

                  {/* Indicação de imagem existente ao editar sem nova seleção */}
                  {!imageFile && isEditing && existingImage && (
                    <div className="flex items-center gap-2 text-sm text-gray-500 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                      <span className="text-blue-500">ℹ</span>
                      <span>Imagem atual será mantida se nenhuma nova for selecionada.</span>
                    </div>
                  )}

                  <p className="text-xs text-gray-400">
                    Formatos aceitos: JPG, PNG, WEBP, GIF · Tamanho máximo: {MAX_FILE_SIZE_MB}MB
                  </p>
                </div>
              </div>
            </div>

            {/* Divisor */}
            <hr className="border-gray-200" />

            {/* Nome do Produto */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do Produto *
              </label>
              <input
                type="text"
                className={`input-field ${errors.name ? "border-red-500" : ""}`}
                placeholder="Ex: Smartphone Samsung Galaxy A54"
                {...register("name", {
                  required: "Nome é obrigatório",
                  minLength: { value: 3, message: "Mínimo 3 caracteres" },
                })}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            {/* Descrição */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                rows={4}
                className={`input-field ${errors.description ? "border-red-500" : ""}`}
                placeholder="Descreva o produto detalhadamente..."
                {...register("description")}
              />
              <p className="mt-1 text-sm text-gray-500">
                Uma boa descrição ajuda os clientes a conhecerem melhor o produto
              </p>
            </div>

            {/* Grid: Preço e Estoque */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Preço */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preço (Kz) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className={`input-field ${errors.price ? "border-red-500" : ""}`}
                  placeholder="450000.00"
                  {...register("price", {
                    required: "Preço é obrigatório",
                    min: { value: 0.01, message: "Preço deve ser maior que zero" },
                  })}
                />
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                )}
              </div>

              {/* Quantidade em Estoque */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade em Estoque *
                </label>
                <input
                  type="number"
                  min="0"
                  className={`input-field ${errors.stock_quantity ? "border-red-500" : ""}`}
                  placeholder="100"
                  {...register("stock_quantity", {
                    required: "Quantidade é obrigatória",
                    min: { value: 0, message: "Quantidade não pode ser negativa" },
                  })}
                />
                {errors.stock_quantity && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.stock_quantity.message}
                  </p>
                )}
              </div>
            </div>

            {/* Categoria */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria *
              </label>
              <select
                className={`input-field ${errors.category ? "border-red-500" : ""}`}
                {...register("category", { required: "Categoria é obrigatória" })}
              >
                <option value="">Selecione uma categoria</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            {/* Disponibilidade */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="in_stock"
                className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                {...register("in_stock")}
              />
              <label htmlFor="in_stock" className="ml-2 text-sm text-gray-700">
                Produto disponível para venda
              </label>
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="button"
                onClick={() => navigate("/seller/products")}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <FiSave className="w-5 h-5" />
                {loading
                  ? isEditing
                    ? "Atualizando..."
                    : "Criando..."
                  : isEditing
                    ? "Atualizar Produto"
                    : "Criar Produto"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
