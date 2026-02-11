export const AnimateButton = ({ children, hoverLabel, className = '', showDots = true, ...props }) => {
  const showOnHover = hoverLabel ?? children;
  const sizerContent =
    typeof children === 'string' && typeof showOnHover === 'string' && String(showOnHover).length > String(children).length
      ? showOnHover
      : children;
  return (
    <button
      type="button"
      className={`c-button group cursor-pointer text-xs pr-6 pl-6 gap-5 py-2.5 bg-white/85 text-[#201a39] uppercase rounded-full overflow-hidden inline-flex items-center ${className}`.trim()}
      {...props}
    >
      <span className="relative overflow-hidden inline-flex items-center justify-center shrink-0 min-w-0">
        <span className="invisible whitespace-nowrap" aria-hidden="true">
          {sizerContent}
        </span>
        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-in-out translate-x-0 group-hover:translate-x-full">
          {children}
        </span>
        <span className="absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-in-out -translate-x-full group-hover:translate-x-0">
          {showOnHover}
        </span>
      </span>
      {showDots && (
        <span className="c-button__dots">
          <span className="c-button__dot c-button__dot--spread" />
          <span className="c-button__dot c-button__dot--spread" />
          <span className="c-button__dot c-button__dot--spread" />
          <span className="c-button__dot c-button__dot--spread" />
          <span className="c-button__dot c-button__dot--center" />
        </span>
      )}
    </button>
  );
};
