export const Quote = () => {
  return (
    <div className="flex flex-col justify-center items-center h-full bg-gray-50 p-8">
      <blockquote className="text-2xl font-medium text-gray-800 max-w-xl text-center">
        “The customer service I received was exceptional. 
        The support team went above and beyond to address my concerns.“
      </blockquote>
      <div className="mt-6 text-center">
        <p className="font-semibold text-gray-900">Jules Winnfield</p>
        <p className="text-sm text-gray-500">CEO, Acme Inc</p>
      </div>
    </div>
  );
}
