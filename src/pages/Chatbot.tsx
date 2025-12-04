import { useState, useRef, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, User, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const Chatbot = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate('/auth');
    }
  }, [navigate]);
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    {
      role: "assistant",
      content: "Hello! I'm your River Guardians AI assistant. I can help you with river pollution, waste management, water quality, and environmental conservation. Ask me anything!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const getAIResponse = async (question: string): Promise<string> => {
    const responses = {
      greeting: "🌱 Hello! I'm your River Guardians AI assistant. I can help with river conservation, pollution prevention, waste management, and environmental protection. What would you like to know?",
      river: "🌊 Rivers are vital ecosystems! To protect them:\n\n• Don't dump waste in rivers\n• Report pollution using our Dashboard\n• Join cleanup drives\n• Reduce plastic use\n• Support conservation organizations\n\nClean rivers support biodiversity and communities.",
      pollution: "🏭 Water pollution sources:\n\n• Industrial waste\n• Sewage and wastewater\n• Agricultural runoff\n• Plastic waste\n\nSolutions: Proper disposal, treatment plants, reducing chemicals, community awareness.",
      waste: "♻️ Waste management steps:\n\n1. Segregate waste (wet, dry, recyclable)\n2. Reduce single-use plastics\n3. Compost organic waste\n4. Recycle materials\n5. Report illegal dumping\n\nEvery action helps!",
      plastic: "🚫 Plastic pollution facts:\n\n• Takes 500+ years to decompose\n• Harms marine life\n• Creates microplastics\n\nActions: Use reusables, avoid single-use, recycle properly.",
      help: "🤝 How to help:\n\n• Join cleanup drives\n• Report waste on our platform\n• Educate others\n• Reduce personal waste\n• Support NGOs\n\nTogether we make a difference!",
      report: "📱 Report pollution:\n\n1. Go to Dashboard\n2. Fill waste report form\n3. Add location\n4. Include photos\n5. Describe waste type\n\nWe track all reports!",
      quality: "💧 Water quality signs:\n\n✅ Good: Clear, no smell, aquatic life\n❌ Bad: Discolored, odor, dead fish\n\nAlways use treated water for drinking.",
      community: "👥 Join our community:\n\n• Visit Community page\n• Join local groups\n• Participate in cleanups\n• Share experiences\n• Collaborate on projects"
    };

    const q = question.toLowerCase();
    
    if (q.includes('hello') || q.includes('hi')) return responses.greeting;
    if (q.includes('river') || q.includes('water')) return responses.river;
    if (q.includes('pollution')) return responses.pollution;
    if (q.includes('waste') || q.includes('garbage')) return responses.waste;
    if (q.includes('plastic')) return responses.plastic;
    if (q.includes('help') || q.includes('clean')) return responses.help;
    if (q.includes('report')) return responses.report;
    if (q.includes('quality')) return responses.quality;
    if (q.includes('community')) return responses.community;
    
    return responses.greeting;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    setTimeout(async () => {
      try {
        const response = await getAIResponse(input);
        setMessages((prev) => [...prev, {
          role: "assistant",
          content: response,
        }]);
      } catch (error) {
        setMessages((prev) => [...prev, {
          role: "assistant",
          content: "🌱 I'm here to help with environmental questions!",
        }]);
      }
      
      setIsLoading(false);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AI Environmental Assistant
          </h1>
          <p className="text-muted-foreground">Get expert advice on environmental protection and river conservation</p>
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle>Environmental AI Assistant</CardTitle>
                <CardDescription>Ask questions about pollution, conservation, and sustainability</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-4 h-[500px] overflow-y-auto p-4 bg-muted/30 rounded-lg">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border"
                    }`}
                  >
                    {message.content}
                  </div>
                  {message.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div ref={messagesEndRef} />

            <div className="flex gap-2">
              <Input
                placeholder="Ask about environmental protection..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                disabled={isLoading}
              />
              <Button onClick={handleSend} size="icon" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Chatbot;