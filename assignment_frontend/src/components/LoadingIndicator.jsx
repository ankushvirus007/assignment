/**
 * LoadingIndicator Component
 * Displays a spinner and loading message
 */
export default function LoadingIndicator() {
  return (
    <div className="loading-indicator">
      <div className="spinner"></div>
      <p>Loading transactions...</p>
    </div>
  );
}
