import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface RetellChatAgentProps {
  publicKey: string;
  agentId?: string;
}

declare global {
  interface Window {
    RetellWebClient: any;
  }
}

const RetellChatAgent: React.FC<RetellChatAgentProps> = ({ publicKey, agentId }) => {
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const retellClientRef = useRef<any>(null);

  useEffect(() => {
    // Load Retell Web Client from CDN
    const loadRetellScript = () => {
      if (window.RetellWebClient || isScriptLoaded) {
        initializeRetellClient();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@retellai/web-client@latest/dist/retell-client.min.js';
      script.onload = () => {
        setIsScriptLoaded(true);
        initializeRetellClient();
      };
      script.onerror = () => {
        console.error('Failed to load Retell script');
        toast({
          title: "Error",
          description: "Failed to load voice client",
          variant: "destructive",
        });
      };
      document.head.appendChild(script);
    };

    const initializeRetellClient = () => {
      try {
        if (window.RetellWebClient) {
          retellClientRef.current = new window.RetellWebClient();
          
          // Set up event listeners
          retellClientRef.current.on('conversationStarted', () => {
            console.log('Conversation started');
            setIsConnected(true);
            setIsLoading(false);
            toast({
              title: "Connected",
              description: "Voice conversation started",
            });
          });

          retellClientRef.current.on('conversationEnded', () => {
            console.log('Conversation ended');
            setIsConnected(false);
            setIsLoading(false);
            toast({
              title: "Disconnected",
              description: "Voice conversation ended",
            });
          });

          retellClientRef.current.on('error', (error: any) => {
            console.error('Retell error:', error);
            setIsConnected(false);
            setIsLoading(false);
            toast({
              title: "Error",
              description: "Failed to connect to voice agent",
              variant: "destructive",
            });
          });

          retellClientRef.current.on('update', (update: any) => {
            console.log('Retell update:', update);
          });
        }
      } catch (error) {
        console.error('Failed to initialize Retell client:', error);
        toast({
          title: "Error",
          description: "Failed to initialize voice client",
          variant: "destructive",
        });
      }
    };

    loadRetellScript();

    return () => {
      if (retellClientRef.current) {
        try {
          retellClientRef.current.stopConversation();
        } catch (error) {
          console.error('Error stopping conversation:', error);
        }
      }
    };
  }, [toast, isScriptLoaded]);

  const startConversation = async () => {
    if (!retellClientRef.current || !publicKey) {
      toast({
        title: "Error",
        description: "Voice client not ready or missing API key",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Request microphone permission
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Start conversation with Retell AI
      await retellClientRef.current.startConversation({
        sampleRate: 24000,
        enableUpdate: true,
        accessToken: publicKey,
        ...(agentId && { agentId })
      });
      
    } catch (error) {
      console.error('Failed to start conversation:', error);
      setIsLoading(false);
      toast({
        title: "Error",
        description: "Failed to start voice conversation. Please check microphone permissions.",
        variant: "destructive",
      });
    }
  };

  const stopConversation = () => {
    if (retellClientRef.current) {
      try {
        retellClientRef.current.stopConversation();
      } catch (error) {
        console.error('Error stopping conversation:', error);
      }
    }
  };

  const toggleMute = () => {
    if (retellClientRef.current && isConnected) {
      try {
        if (isMuted) {
          retellClientRef.current.unmute();
        } else {
          retellClientRef.current.mute();
        }
        setIsMuted(!isMuted);
      } catch (error) {
        console.error('Error toggling mute:', error);
      }
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className="flex flex-col items-center gap-4 bg-card border border-border rounded-2xl p-6 shadow-[var(--shadow-elegant)]">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">AI Voice Assistant</h3>
          <p className="text-sm text-muted-foreground">
            {isConnected ? 'Connected - Ask me anything!' : 'Click to start voice chat'}
          </p>
        </div>
        
        <div className="flex gap-3">
          {!isConnected ? (
            <Button
              onClick={startConversation}
              disabled={isLoading}
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full w-14 h-14 flex items-center justify-center"
            >
              {isLoading ? (
                <div className="w-6 h-6 animate-spin rounded-full border-2 border-accent-foreground border-t-transparent" />
              ) : (
                <Phone className="w-6 h-6" />
              )}
            </Button>
          ) : (
            <>
              <Button
                onClick={toggleMute}
                variant="outline"
                className="rounded-full w-12 h-12 flex items-center justify-center"
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </Button>
              
              <Button
                onClick={stopConversation}
                variant="destructive"
                className="rounded-full w-14 h-14 flex items-center justify-center"
              >
                <PhoneOff className="w-6 h-6" />
              </Button>
            </>
          )}
        </div>
        
        {isConnected && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Live conversation
          </div>
        )}
      </div>
    </div>
  );
};

export default RetellChatAgent;