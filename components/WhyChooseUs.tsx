import { ShieldCheck, Clock, CircleDollarSign, Wrench } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Certified Experts",
      description: "Our mechanics are fully vetted and highly experienced with all car makes.",
      icon: <Wrench className="w-6 h-6" />,
    },
    {
      title: "Transparent Pricing",
      description: "No hidden costs. You'll get a detailed estimate before any work begins.",
      icon: <CircleDollarSign className="w-6 h-6" />,
    },
    {
      title: "Fast Turnaround",
      description: "We value your time. Most services are completed within the same day.",
      icon: <Clock className="w-6 h-6" />,
    },
    {
      title: "Service Warranty",
      description: "Get peace of mind with a 6-month warranty on all repairs and parts.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Why Choose Our Service?
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We provide the most reliable vehicle repair solutions with a focus on quality and customer satisfaction.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-purple-600 transition-colors">
              <div className="w-14 h-14 rounded-full bg-purple-600 text-white flex items-center justify-center mb-6 shadow-md shadow-purple-200">
                {feature.icon}
              </div>
              <h3 className="font-bold text-lg mb-3 text-slate-900">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}