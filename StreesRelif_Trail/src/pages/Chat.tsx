import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Heart, AlertTriangle, Phone, Calendar } from "lucide-react";
import Header from "@/components/Header";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: "normal" | "crisis" | "referral";
  suggestedActions?: Array<{
    label: string;
    action: string;
    icon: any;
  }>;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your AI mental health support assistant. I'm here to listen and provide helpful coping strategies. How are you feeling today?",
      sender: "ai",
      timestamp: new Date(),
      suggestedActions: [
        { label: "Book Session", action: "booking", icon: Calendar },
        { label: "Crisis Helpline", action: "crisis", icon: Phone },
      ]
    }
  ]);
  
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = (userMessage: string): Message => {
    const lowercaseMessage = userMessage.toLowerCase();
    
    // Crisis detection
    if (lowercaseMessage.includes("suicide") || lowercaseMessage.includes("harm myself") || lowercaseMessage.includes("end it all")) {
      return {
        id: Date.now().toString(),
        content: "I'm really concerned about what you're sharing. Please know that you're not alone, and help is available. I strongly encourage you to speak with a mental health professional right away. Would you like me to connect you with crisis support resources?",
        sender: "ai",
        timestamp: new Date(),
        type: "crisis",
        suggestedActions: [
          { label: "Crisis Helpline", action: "crisis", icon: Phone },
          { label: "Emergency Services", action: "emergency", icon: AlertTriangle },
          { label: "Book Urgent Session", action: "urgent-booking", icon: Calendar },
        ]
      };
    }

    // Anxiety response
    if (lowercaseMessage.includes("anxious") || lowercaseMessage.includes("anxiety") || lowercaseMessage.includes("worried")) {
      return {
        id: Date.now().toString(),
        content: "I understand you're feeling anxious. That's a very common experience, and there are effective ways to manage anxiety. Here are some immediate coping strategies you can try:\n\n• Deep breathing: Try the 4-7-8 technique\n• Grounding: Name 5 things you can see, 4 you can touch, 3 you can hear\n• Progressive muscle relaxation\n\nWould you like me to guide you through one of these techniques, or would you prefer to explore other resources?",
        sender: "ai",
        timestamp: new Date(),
        suggestedActions: [
          { label: "Guided Breathing", action: "breathing", icon: Heart },
          { label: "Book Session", action: "booking", icon: Calendar },
        ]
      };
    }

    // Stress response
    if (lowercaseMessage.includes("stressed") || lowercaseMessage.includes("overwhelmed") || lowercaseMessage.includes("pressure")) {
      return {
        id: Date.now().toString(),
        content: "It sounds like you're dealing with a lot of stress right now. Stress is a normal response, but it's important to manage it effectively. Here are some strategies that might help:\n\n• Break large tasks into smaller, manageable steps\n• Practice time management and prioritization\n• Take regular breaks\n• Try relaxation techniques\n• Talk to someone you trust\n\nRemember, seeking support is a sign of strength, not weakness. How long have you been feeling this way?",
        sender: "ai",
        timestamp: new Date(),
        suggestedActions: [
          { label: "Stress Resources", action: "resources", icon: Heart },
          { label: "Book Session", action: "booking", icon: Calendar },
        ]
      };
    }

    // Default supportive response
    return {
      id: Date.now().toString(),
      content: "Thank you for sharing that with me. I'm here to listen and support you. It takes courage to reach out, and I want you to know that your feelings are valid. \n\nCan you tell me a bit more about what's been on your mind lately? Sometimes talking through things can help us gain clarity and find helpful strategies.",
      sender: "ai",
      timestamp: new Date(),
      suggestedActions: [
        { label: "Explore Resources", action: "resources", icon: Heart },
        { label: "Book Session", action: "booking", icon: Calendar },
      ]
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      const aiResponse = simulateAIResponse(userMessage.content);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);

      // Show crisis alert if needed
      if (aiResponse.type === "crisis") {
        toast({
          title: "Crisis Support Available",
          description: "Please consider reaching out to emergency services or crisis helplines if you're in immediate danger.",
          variant: "destructive",
        });
      }
    }, 1000 + Math.random() * 2000);
  };

  const handleSuggestedAction = (action: string) => {
    switch (action) {
      case "booking":
      case "urgent-booking":
        toast({
          title: "Redirecting to Booking",
          description: "Taking you to schedule a session with a counselor.",
        });
        break;
      case "crisis":
        toast({
          title: "Crisis Support",
          description: "National Crisis Hotline: 988 (available 24/7)",
        });
        break;
      case "emergency":
        toast({
          title: "Emergency Services",
          description: "If you're in immediate danger, please call 911 or your local emergency number.",
          variant: "destructive",
        });
        break;
      case "breathing":
        toast({
          title: "Guided Breathing",
          description: "Starting a 4-7-8 breathing exercise...",
        });
        break;
      case "resources":
        toast({
          title: "Resources",
          description: "Opening mental health resource library...",
        });
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#ffedd8]">
      <Header />

      <div className="pt-20 pb-4 px-4">
        <div className="container mx-auto max-w-4xl mt-6">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* <div className="inline-flex items-center gap-2 bg-healing-green/10 rounded-full px-4 py-2 mb-4">
              <Bot className="w-4 h-4 text-healing-green" />
              <span className="text-sm font-medium text-healing-green">
                AI Mental Health Support
              </span>
            </div> */}
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Safe Space to <span className="text-healing-green">Talk</span>
            </h1>
            <p className="text-[#000000] font-medium">
              Confidential, 24/7 support with personalized coping strategies
            </p>
          </motion.div>

          {/* Chat Container */}
          <Card className="h-[70vh] flex flex-col shadow-calm">
            <CardHeader className="border-b bg-[#ade8f4] rounded-tl-lg rounded-tr-lg">
              <CardTitle className="flex items-center gap-2 text-foreground">
                <div className="w-10 h-10 bg-healing-green/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-healing-green" />
                </div>
                AI Mental Health Assistant
                <Badge
                  variant="secondary"
                  className="ml-auto bg-[#7ae582] hover:bg-[#25a18e]"
                >
                  Online
                </Badge>
              </CardTitle>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#caf0f8]">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%]  ${
                        message.sender === "user" ? "order-2" : "order-1"
                      }`}
                    >
                      <div
                        className={`flex items-start gap-3  ${
                          message.sender === "user"
                            ? "flex-row-reverse"
                            : "flex-row"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center bg-[#b7efc5] ${
                            message.sender === "user"
                              ? "bg-healing-green text-white"
                              : "bg-calm-blue/20 text-calm-blue"
                          }`}
                        >
                          {message.sender === "user" ? (
                            <User className="w-4 h-4" />
                          ) : (
                            <Bot className="w-4 h-4 " />
                          )}
                        </div>

                        <div
                          className={`rounded-2xl px-4 py-3 bg-[#92e6a7] ${
                            message.sender === "user"
                              ? "bg-healing-green text-white"
                              : message.type === "crisis"
                              ? "bg-red-50 border border-red-200 text-red-900"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          <p className="whitespace-pre-wrap">
                            {message.content}
                          </p>

                          {message.suggestedActions && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {message.suggestedActions.map((action, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  className="h-8 text-xs bg-[#b07d62] border-[#b07d62] text-white hover:bg-[#9d6b53] hover:border-[#9d6b53] hover:-translate-y-0.5"
                                  onClick={() =>
                                    handleSuggestedAction(action.action)
                                  }
                                >
                                  <action.icon className="w-3 h-3 mr-1" />
                                  {action.label}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div
                        className={`text-xs text-muted-foreground mt-1 ${
                          message.sender === "user" ? "text-right" : "text-left"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start "
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-calm-blue/20 text-calm-blue flex items-center justify-center ">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-muted rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </CardContent>

            {/* Input */}
            <div
              className="border-t p-4 bg-[#fff2b2] rounded-br-lg rounded-bl-lg"
            >
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message... (This is a safe, confidential space)"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  variant="healing"
                  className="bg-[#ffba08]"
                >
                  <Send className="w-4 h-4 text-[#02010a]" />
                </Button>
              </div>

              <p className="text-xs text-[#00000] mt-2 text-center font-medium">
                🔒 This conversation is confidential. In crisis situations, we
                may recommend professional help.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Chat;