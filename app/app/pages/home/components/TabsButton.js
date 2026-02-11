export const TabsButton = ({ label = 'Single', hoverLabel, className = '' }) => {
    const showLabel = hoverLabel ?? label;
    return (
        <div className={`group rounded-full relative overflow-hidden inline-flex items-center justify-center px-6 py-3 text-sm font-mono uppercase text-[#48337b] bg-[#48337b]/15 cursor-pointer ${className}`.trim()}>
            <span className="invisible whitespace-nowrap" aria-hidden="true">
                {label.length >= (showLabel?.length ?? 0) ? label : showLabel}
            </span>
            <span className="absolute inset-0 flex items-center justify-center w-full h-full transition-transform duration-150 ease-in-out translate-x-0 group-hover:translate-x-full">
                {label}
            </span>
            <span className="absolute inset-0 flex items-center justify-center w-full h-full transition-transform duration-150 ease-in-out -translate-x-full group-hover:translate-x-0">
                {showLabel}
            </span>
        </div>
    );
};