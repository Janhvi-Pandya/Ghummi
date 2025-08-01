import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { SendHorizontal, Bot, User } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const tasteProfileSchema = z.object({
  userInput: z.string().min(10, "Please provide more details about your preferences"),
  destination: z.string().min(2, "Please specify your destination"),
  days: z.number().min(1, "Must be at least 1 day").max(7, "Maximum 7 days"),
  venuesPerDay: z.number().min(1, "Must be at least 1 place").max(7, "Maximum 7 places per day"),
});

type TasteProfileForm = z.infer<typeof tasteProfileSchema>;

interface TasteProfileFormProps {
  onSubmit: () => void;
  onItineraryGenerated: (itinerary: any) => void;
}

export default function TasteProfileForm({ onSubmit, onItineraryGenerated }: TasteProfileFormProps) {
  const [destination, setDestination] = useState("");
  const { toast } = useToast();

  const form = useForm<TasteProfileForm>({
    resolver: zodResolver(tasteProfileSchema),
    defaultValues: {
      userInput: "",
      destination: "",
      days: 3,
      venuesPerDay: 4,
    },
  });

  const generateItineraryMutation = useMutation({
    mutationFn: async (data: TasteProfileForm) => {
      const requestData = {
        ...data,
        venuesPerDay: data.venuesPerDay || 4
      };
      const response = await apiRequest("POST", "/api/itinerary/generate", requestData);
      return response.json();
    },
    onSuccess: (data) => {
      onItineraryGenerated(data);
      toast({
        title: "Itinerary Generated!",
        description: "Your personalized travel itinerary is ready.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      });
      console.error("Error generating itinerary:", error);
    },
  });

  const handleSubmit = (data: TasteProfileForm) => {
    onSubmit();
    generateItineraryMutation.mutate(data);
  };

  const handleQuickStart = (type: 'minimalist' | 'vintage') => {
    const examples = {
      minimalist: "I love Muji's aesthetic, Scandinavian design, and specialty coffee shops with clean lines and natural light. I prefer quiet, uncluttered spaces and am drawn to modern architecture. I hate crowded tourist spots and prefer authentic local experiences.",
      vintage: "I'm passionate about jazz clubs, vintage record shops, and film photography. I love browsing antique stores and discovering hidden speakeasies. I prefer places with character and history over modern chain establishments."
    };
    
    form.setValue("userInput", examples[type]);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tell me about your taste</h2>
          <p className="text-gray-600">Describe what you love - movies, music, places, food, anything that defines your style</p>
        </div>

        <Card className="bg-gray-50 border-none shadow-sm">
          <CardContent className="p-8">
            <div className="space-y-6">
              {/* AI Avatar */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="text-white" size={16} />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-none p-4 shadow-sm flex-1">
                  <p className="text-gray-700">Hi! I'm G<span className="font-serif italic">h</span>humi, your AI travel assistant. I'll create a personalized itinerary based on your unique taste. Tell me:</p>
                  <ul className="mt-3 space-y-1 text-sm text-gray-600">
                    <li>• What movies, music, or books do you love?</li>
                    <li>• What's your ideal cafe or restaurant vibe?</li>
                    <li>• Any neighborhoods or places that inspire you?</li>
                    <li>• Where are you traveling to?</li>
                  </ul>
                </div>
              </div>

              {/* Form */}
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <div className="flex items-end space-x-4">
                    <div className="flex-1 space-y-3">
                      <FormField
                        control={form.control}
                        name="destination"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <input
                                {...field}
                                placeholder="Where are you traveling? (e.g., Tokyo, Paris, New York)"
                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                value={destination}
                                onChange={(e) => {
                                  setDestination(e.target.value);
                                  field.onChange(e.target.value);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="flex gap-3">
                        <FormField
                          control={form.control}
                          name="days"
                          render={({ field }) => (
                            <FormItem className="w-32">
                              <FormLabel className="text-sm text-gray-700">Trip length</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  min="1"
                                  max="7"
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value))}
                                  className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                  placeholder="3"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="venuesPerDay"
                          render={({ field }) => (
                            <FormItem className="w-40">
                              <FormLabel className="text-sm text-gray-700">Places per day</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  min="1"
                                  max="7"
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value) || 4)}
                                  className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                  placeholder="4"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="flex-1">
                          <label className="text-sm text-gray-700 block mb-2">Itinerary</label>
                          <div className="text-sm text-gray-500 p-3 bg-gray-50 rounded-xl">
                            {form.watch("days") || 3} day{(form.watch("days") || 3) !== 1 ? 's' : ''} • {form.watch("venuesPerDay") || 4} places per day in {destination || 'your destination'}
                          </div>
                        </div>
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="userInput"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="I love Wes Anderson films, minimalist cafes, Japanese jazz, and bookstores like Daikanyama T-Site. I live in New York and I'm visiting Tokyo next month. I hate tourist traps and prefer quiet neighborhoods..."
                                className="w-full p-4 border border-gray-200 rounded-2xl resize-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                rows={4}
                              />
                            </FormControl>
                            <div className="flex items-center justify-between mt-2 px-1">
                              <span className="text-sm text-gray-400">Be as specific as possible - it helps me understand your taste better</span>
                              <span className="text-sm text-gray-400">{field.value.length}/500</span>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="bg-primary hover:bg-primary/90 p-4 rounded-2xl"
                      disabled={generateItineraryMutation.isPending}
                    >
                      <SendHorizontal size={20} />
                    </Button>
                  </div>
                </form>
              </Form>

              {/* Quick Start Options */}
              <div className="border-t pt-6">
                <p className="text-sm text-gray-500 mb-3">Or try these examples:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="text-left p-4 h-auto justify-start hover:border-primary hover:bg-indigo-50"
                    onClick={() => handleQuickStart('minimalist')}
                  >
                    <div>
                      <div className="font-medium text-gray-900">Minimalist Explorer</div>
                      <div className="text-sm text-gray-600 mt-1">Muji, Scandinavian design, specialty coffee</div>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="text-left p-4 h-auto justify-start hover:border-secondary hover:bg-pink-50"
                    onClick={() => handleQuickStart('vintage')}
                  >
                    <div>
                      <div className="font-medium text-gray-900">Vintage Soul</div>
                      <div className="text-sm text-gray-600 mt-1">Jazz clubs, vintage shops, film photography</div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
