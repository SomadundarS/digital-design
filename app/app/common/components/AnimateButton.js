export const AnimateButton = ({ children, className = '', ...props }) => {
  return (
    <button type="button" className={`c-button text-sm pr-6 pl-8 gap-5 py-2.5 bg-white/85 text-[#201a39] uppercase rounded-full ${className}`.trim()} {...props}>
      {children}
      <span className="c-button__dots">
        <span className="c-button__dot c-button__dot--spread" />
        <span className="c-button__dot c-button__dot--spread" />
        <span className="c-button__dot c-button__dot--spread" />
        <span className="c-button__dot c-button__dot--spread" />
        <span className="c-button__dot c-button__dot--center" />
      </span>
    </button>
  );
};
