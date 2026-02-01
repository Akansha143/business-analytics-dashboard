const Card = ({ children, className = '', hover = false }) => {
  return (
    <div
      className={`
        bg-gradient-to-br from-white to-gray-50/50
        border border-gray-200/60
        rounded-2xl
        shadow-sm
        backdrop-blur-sm
        ${hover ? 'transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-indigo-200/60' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;