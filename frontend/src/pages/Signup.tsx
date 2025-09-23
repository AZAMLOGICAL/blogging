import { Quote } from "../components/Quote"

export const Signup = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
      {/* Left side: Signup form */}
      <div className="flex items-center justify-center p-8">
        {/* your signup form code */}
      </div>

      {/* Right side: Quote */}
      <Quote />
    </div>
  );
}
