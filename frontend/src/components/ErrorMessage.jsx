export default function ErrorMessage({ message = 'Something went wrong. Please try again.' }) {
  return (
    <div className="py-24 text-center">
      <p className="text-red-500">{message}</p>
    </div>
  );
}
