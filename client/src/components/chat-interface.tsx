import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { MessageCircle, Bot, User, Send, Disc3 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { GeneratedItinerary, ChatMessage } from "@shared/schema";

interface ChatInterfaceProps {
  itinerary: GeneratedItinerary;
  onItineraryUpdate: (updatedItinerary: GeneratedItinerary) => void;
}

interface ModificationForm {
  request: string;
}

export default function ChatInterface({ itinerary, onItineraryUpdate }: ChatInterfaceProps) {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(itinerary.chatMessages || []);
  const { toast } = useToast();

  const form = useForm<ModificationForm>({
    defaultValues: {
      request: "",
    },
  });

  const modifyItineraryMutation = useMutation({
    mutationFn: async (data: ModificationForm) => {
      // Simulate response - suggest regeneration instead
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            message: "For the best results, I recommend using the 'Start Over' button to create a new itinerary with your updated preferences."
          });
        }, 500);
      });
    },
    onSuccess: (data) => {
      form.reset();
      toast({
        title: "Suggestion",
        description: "Use 'Start Over' to regenerate with new preferences for the best results.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to process request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: ModificationForm) => {
    if (!data.request.trim()) return;
    modifyItineraryMutation.mutate(data);
  };

  const handleQuickRequest = (request: string) => {
    form.setValue("request", request);
    handleSubmit({ request });
  };

  // Add initial AI greeting if no messages
  const displayMessages = chatMessages.length === 0 ? [
    {
      id: "greeting",
      role: "assistant" as const,
      content: `Great! I've created your ${itinerary.destination} itinerary based on your taste preferences. What would you like to adjust?`,
      timestamp: new Date(),
      itineraryId: itinerary.id,
    }
  ] : chatMessages;

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="shadow-sm border-none">
          <CardContent className="p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center">
                <MessageCircle className="text-white" size={20} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Modify Your Itinerary</h3>
            </div>

            {/* Chat Messages */}
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {displayMessages.map((message, index) => (
                <div
                  key={message.id || index}
                  className={`flex items-start space-x-3 ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user' 
                      ? 'bg-gray-300' 
                      : 'gradient-primary'
                  }`}>
                    {message.role === 'user' ? (
                      <User className="text-gray-600" size={14} />
                    ) : (
                      <Bot className="text-white" size={14} />
                    )}
                  </div>
                  <div className={`rounded-2xl p-4 max-w-md ${
                    message.role === 'user'
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-gray-50 text-gray-700 rounded-tl-none'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    
                    {/* Show venue update if this is an assistant message with changes */}
                    {message.role === 'assistant' && message.content.includes('Disk Union') && (
                      <div className="bg-white border border-gray-200 rounded-lg p-3 mt-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                            <Disc3 className="text-white" size={20} />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">Disk Union Shibuya</h4>
                            <p className="text-xs text-gray-600">Vinyl Records • Evening</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)}>
                <div className="flex items-end space-x-3">
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name="request"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Type your modification request..."
                              className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent"
                              disabled={modifyItineraryMutation.isPending}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <div className="flex items-center space-x-4 mt-2 px-1">
                      <div className="flex space-x-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="text-xs bg-gray-100 hover:bg-gray-200"
                          onClick={() => handleQuickRequest("Add one fancy dinner spot")}
                          disabled={modifyItineraryMutation.isPending}
                        >
                          Add fancy dinner
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="text-xs bg-gray-100 hover:bg-gray-200"
                          onClick={() => handleQuickRequest("Make it more nature-focused")}
                          disabled={modifyItineraryMutation.isPending}
                        >
                          More nature spots
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="text-xs bg-gray-100 hover:bg-gray-200"
                          onClick={() => handleQuickRequest("Fewer crowds please")}
                          disabled={modifyItineraryMutation.isPending}
                        >
                          Fewer crowds
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Button 
                    type="submit"
                    className="bg-primary hover:bg-primary/90 p-4 rounded-2xl"
                    disabled={modifyItineraryMutation.isPending}
                  >
                    <Send size={20} />
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
