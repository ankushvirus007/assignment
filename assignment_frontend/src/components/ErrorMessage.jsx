/**
 * ErrorMessage Component
 * Displays an error message to the user
 * @param {Object} props
 * @param {string} props.message - Error message to display
 */
export default function ErrorMessage({ message }) {
  return (
    <div className="error-message">
      <p>⚠️ {message}</p>
    </div>
  );
}
