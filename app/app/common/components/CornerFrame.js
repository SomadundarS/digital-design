const CORNERS = [
  { key: 'topLeft', pos: 'top-2 left-2', prop: 'showTopLeft' },
  { key: 'topRight', pos: 'top-2 right-2', prop: 'showTopRight' },
  { key: 'bottomLeft', pos: 'bottom-2 left-2', prop: 'showBottomLeft' },
  { key: 'bottomRight', pos: 'bottom-2 right-2', prop: 'showBottomRight' },
];

export const CornerFrame = ({
  children,
  className = '',
  showCorners = true,
  showTopLeft = true,
  showTopRight = true,
  showBottomLeft = true,
  showBottomRight = true,
}) => {
  const flags = { showTopLeft, showTopRight, showBottomLeft, showBottomRight };

  return (
    <div
      className={`flex justify-center items-center relative rounded-2xl overflow-visible ${className}`}
    >
      {showCorners &&
        CORNERS.filter((c) => flags[c.prop]).map((c, i) => (
          <span
            key={c.key}
            className={`absolute ${c.pos} w-1 h-1 rounded-full bg-[#a7a5ad]`}
            aria-hidden
          />
        ))}
      {children}
    </div>
  );
};
