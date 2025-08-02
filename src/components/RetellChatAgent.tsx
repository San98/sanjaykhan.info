import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { MessageCircle, Send, X, Minimize2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface RetellChatAgentProps {
  publicKey: string;
  agentId: string;
}

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

const RetellChatAgent: React.FC<RetellChatAgentProps> = ({ publicKey, agentId }) => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const connectToRetell = async () => {
    try {
      setIsLoading(true);
      
      // Initialize WebSocket connection to Retell AI
      const ws = new WebSocket(`wss://api.retellai.com/v2/create-web-call`);
      
      ws.onopen = () => {
        console.log('Connected to Retell AI');
        // Send authentication and agent configuration
        ws.send(JSON.stringify({
          type: 'start_call',
          agent_id: agentId,
          api_key: publicKey,
          call_type: 'web_call'
        }));
        setIsConnected(true);
        setIsLoading(false);
        
        // Add welcome message
        const welcomeMessage: ChatMessage = {
          id: Date.now().toString(),
          text: "Hello! I'm your AI assistant. How can I help you today?",
          sender: 'agent',
          timestamp: new Date()
        };
        setMessages([welcomeMessage]);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'agent_response' && data.text) {
            const agentMessage: ChatMessage = {
              id: Date.now().toString(),
              text: data.text,
              sender: 'agent',
              timestamp: new Date()
            };
            setMessages(prev => [...prev, agentMessage]);
          }
        } catch (error) {
          console.error('Error parsing message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
        setIsLoading(false);
        toast({
          title: "Connection Error",
          description: "Failed to connect to chat agent",
          variant: "destructive",
        });
      };

      ws.onclose = () => {
        console.log('Disconnected from Retell AI');
        setIsConnected(false);
        setIsLoading(false);
      };

      wsRef.current = ws;

    } catch (error) {
      console.error('Failed to connect:', error);
      setIsLoading(false);
      toast({
        title: "Error",
        description: "Failed to initialize chat agent",
        variant: "destructive",
      });
    }
  };

  const sendMessage = async () => {
    if (!inputValue.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Send message to Retell AI
    wsRef.current.send(JSON.stringify({
      type: 'user_message',
      text: inputValue
    }));

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const closeChat = () => {
    if (wsRef.current) {
      wsRef.current.close();
    }
    setIsOpen(false);
    setMessages([]);
    setIsConnected(false);
  };

  const openChat = () => {
    setIsOpen(true);
    if (!isConnected) {
      connectToRetell();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <div className="fixed bottom-8 right-8 z-50">
          <Button
            onClick={openChat}
            className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center shadow-[var(--shadow-elegant)]"
          >
            <MessageCircle className="w-8 h-8" />
          </Button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
          isMinimized ? 'h-14' : 'h-96'
        } w-80`}>
          <Card className="h-full flex flex-col border-accent/20 shadow-[var(--shadow-elegant)]">
            {/* Header */}
            <CardHeader className="p-4 bg-accent text-accent-foreground rounded-t-lg flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <span className="font-semibold">AI Assistant</span>
                {isConnected && (
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-accent-foreground hover:bg-accent-foreground/20 p-1 h-auto"
                >
                  <Minimize2 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeChat}
                  className="text-accent-foreground hover:bg-accent-foreground/20 p-1 h-auto"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            {/* Chat Content */}
            {!isMinimized && (
              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/5">
                  {isLoading && (
                    <div className="flex justify-center items-center py-4">
                      <div className="w-6 h-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                      <span className="ml-2 text-sm text-muted-foreground">Connecting...</span>
                    </div>
                  )}
                  
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg text-sm ${
                          message.sender === 'user'
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-border/50">
                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      disabled={!isConnected}
                      className="flex-1"
                    />
                    <Button
                      onClick={sendMessage}
                      disabled={!inputValue.trim() || !isConnected}
                      className="bg-accent hover:bg-accent/90 text-accent-foreground"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      )}
    </>
  );
};

export default RetellChatAgent;