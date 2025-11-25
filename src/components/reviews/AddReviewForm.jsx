import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { addReview } from '../../services/productService';
import { getErrorMessage } from '../../services/api';

export default function AddReviewForm({ productId, onReviewSubmitted }) {
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(0); // Estado para as estrelas

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    if (rating === 0) {
      toast.error('Por favor, selecione uma classificação de estrelas.');
      return;
    }

    try {
      setLoading(true);
      const reviewData = {
        product_id: productId,
        rating: rating,
        comment: data.comment,
      };

      await addReview(reviewData);
      toast.success('Avaliação enviada com sucesso!');
      reset(); // Limpa o formulário
      setRating(0); // Reseta as estrelas
      onReviewSubmitted(); // Notifica o componente pai para recarregar as avaliações

    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message || 'Ocorreu um erro ao enviar sua avaliação.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-6 mt-8">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Deixe sua Avaliação</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Campo de Classificação (Estrelas) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Classificação *
          </label>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="p-1 focus:outline-none"
              >
                <FiStar
                  className={`w-8 h-8 transition-colors ${
                    star <= rating
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300 hover:text-yellow-200'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Campo de Comentário */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Seu Comentário
          </label>
          <textarea
            rows={4}
            className={`input-field ${errors.comment ? 'border-red-500' : ''}`}
            placeholder="Conte sua experiência com este produto..."
            {...register('comment', {
              required: 'O comentário é obrigatório.',
              minLength: {
                value: 10,
                message: 'O comentário deve ter pelo menos 10 caracteres.'
              }
            })}
          />
          {errors.comment && (
            <p className="mt-1 text-sm text-red-600">{errors.comment.message}</p>
          )}
        </div>

        {/* Botão de Enviar */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? 'Enviando...' : 'Enviar Avaliação'}
        </button>
      </form>
    </div>
  );
}
