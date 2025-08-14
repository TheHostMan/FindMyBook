export default function Button({
  children,
  type="default",
  svgMode,
  activeCssClass,
  onHandleButtonEvent
}) {

  if (svgMode == "empty") {
    return (
      <button className={activeCssClass} type={type} onClick={onHandleButtonEvent}>
        {children}
      </button>
    );
  }

  return (
    <button className={activeCssClass} type={type} onClick={onHandleButtonEvent}>
      {svgMode == "backArrow" ? (
        <svg className="back-icon" viewBox="0 0 24 24">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      )}
      {children}
    </button>
  );
}
