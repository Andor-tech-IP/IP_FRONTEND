export const Loader = () => {
  const circleCommonClasses =
    "h-2.5 w-2.5 bg-current rounded-full";

  return (
    <div className="flex h-full items-center justify-center space-x-1">
      <div
        className={`${circleCommonClasses} animate-bounce`}
        style={{ animationDelay: "0ms" }}
      ></div>
      <div
        className={`${circleCommonClasses} animate-bounce`}
        style={{ animationDelay: "150ms" }}
      ></div>
      <div
        className={`${circleCommonClasses} animate-bounce`}
        style={{ animationDelay: "300ms" }}
      ></div>
    </div>
  );
};

export default Loader;

