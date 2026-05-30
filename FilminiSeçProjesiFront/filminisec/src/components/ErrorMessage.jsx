export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-red-400 text-5xl mb-4">!</div>
      <p className="text-gray-300 text-lg mb-2">Bir hata oluştu</p>
      <p className="text-gray-500 text-sm mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors cursor-pointer"
        >
          Tekrar Dene
        </button>
      )}
    </div>
  );
}
