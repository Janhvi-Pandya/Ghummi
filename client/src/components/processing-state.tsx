import { useEffect, useState } from "react";
import { Brain, Check, Loader2 } from "lucide-react";

interface ProcessingStep {
  id: string;
  label: string;
  completed: boolean;
  current: boolean;
}

export default function ProcessingState() {
  const [steps, setSteps] = useState<ProcessingStep[]>([
    { id: "interpret", label: "Interpreting cultural preferences", completed: false, current: true },
    { id: "mapping", label: "Mapping to Qloo taste graph", completed: false, current: false },
    { id: "finding", label: "Finding culturally aligned venues", completed: false, current: false },
    { id: "crafting", label: "Crafting your personalized itinerary", completed: false, current: false },
  ]);

  useEffect(() => {
    const progressSteps = () => {
      let currentIndex = 0;
      const interval = setInterval(() => {
        setSteps(prevSteps => {
          const newSteps = [...prevSteps];
          
          // Complete current step
          if (currentIndex > 0) {
            newSteps[currentIndex - 1].completed = true;
            newSteps[currentIndex - 1].current = false;
          }
          
          // Start next step
          if (currentIndex < newSteps.length) {
            newSteps[currentIndex].current = true;
          }
          
          return newSteps;
        });

        currentIndex++;
        
        if (currentIndex >= steps.length) {
          clearInterval(interval);
        }
      }, 2000);

      return () => clearInterval(interval);
    };

    progressSteps();
  }, []);

  return (
    <section className="py-20 gradient-processing">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="w-16 h-16 gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center">
            <Brain className="text-white animate-pulse" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Analyzing your taste profile...</h3>
          <div className="max-w-md mx-auto space-y-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center space-x-3 text-left">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  step.completed 
                    ? 'bg-emerald-500' 
                    : step.current 
                      ? 'bg-primary' 
                      : 'border-2 border-gray-300'
                }`}>
                  {step.completed ? (
                    <Check className="text-white" size={12} />
                  ) : step.current ? (
                    <Loader2 className="text-white animate-spin" size={12} />
                  ) : null}
                </div>
                <span className={`${
                  step.completed || step.current ? 'text-gray-700' : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
