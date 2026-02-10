import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Minimize2, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Mock responses based on keywords
const getMockResponse = (query: string): string => {
  const q = query.toLowerCase();

  if (q.includes('credit score') || q.includes('cibil') || q.includes('bureau')) {
    return "Based on the bureau analysis, the company has a **Commercial CIBIL Score of 742** which falls in the 'Good' category. The promoter's individual CIBIL score is **768** (Excellent). There are no major delinquencies reported in the last 24 months. The company has 3 active credit facilities with a total exposure of ₹12.5 Cr.";
  }

  if (q.includes('revenue') || q.includes('turnover') || q.includes('sales')) {
    return "The company's revenue has shown consistent growth:\n\n- **FY 2023-24**: ₹85.2 Cr (↑18% YoY)\n- **FY 2022-23**: ₹72.1 Cr (↑15% YoY)\n- **FY 2021-22**: ₹62.7 Cr\n\nThe revenue CAGR over 3 years is approximately **16.5%**, indicating healthy business growth.";
  }

  if (q.includes('profit') || q.includes('margin') || q.includes('profitability')) {
    return "The profitability metrics are as follows:\n\n- **Net Profit Margin**: 8.2% (Industry avg: 6.5%)\n- **Operating Margin**: 12.5%\n- **EBITDA Margin**: 15.8%\n- **Return on Equity (ROE)**: 18.5%\n\nThe company is performing above industry benchmarks in terms of profitability.";
  }

  if (q.includes('gst') || q.includes('tax') || q.includes('filing')) {
    return "GST compliance analysis shows:\n\n- **GSTIN**: 27AABCM1234F1Z5\n- **Filing Status**: Regular filer (all returns filed on time)\n- **Average Monthly Turnover**: ₹7.1 Cr\n- **ITC Utilization**: 92.5%\n- **B2B to B2C Ratio**: 75:25\n\nNo discrepancies found between GST returns and financial statements.";
  }

  if (q.includes('bank') || q.includes('cash flow') || q.includes('bsa')) {
    return "Bank Statement Analysis (12 months):\n\n- **Average Bank Balance**: ₹2.8 Cr\n- **Monthly Credits (Avg)**: ₹8.5 Cr\n- **Monthly Debits (Avg)**: ₹8.2 Cr\n- **FOIR**: 42.5% (within acceptable limits)\n- **Cheque Returns**: 2 (0.02% of total transactions)\n\nCash flow appears healthy with consistent inflows.";
  }

  if (q.includes('director') || q.includes('promoter') || q.includes('management')) {
    return "Director/Promoter Assessment:\n\n- **Mr. Rajesh Mehta** (MD) - 25 years experience, clean track record\n- **Mrs. Sunita Mehta** (Director) - Handles operations\n- **No adverse findings** in CIBIL, legal databases, or regulatory filings\n- **DIN Status**: Active for all directors\n- **Other Directorships**: 2 group companies (both operational)\n\nManagement quality rated as **Good**.";
  }

  if (q.includes('risk') || q.includes('concern') || q.includes('flag')) {
    return "Key Risk Factors Identified:\n\n1. **Concentration Risk**: Top 3 customers contribute 45% of revenue\n2. **Working Capital Cycle**: Stretched at 85 days (industry avg: 60 days)\n3. **Related Party Transactions**: ₹2.5 Cr with group companies\n\n**Mitigants**:\n- Long-term contracts with major customers\n- Proposed facility will improve working capital\n- RPTs are at arm's length pricing";
  }

  if (q.includes('recommend') || q.includes('decision') || q.includes('approve')) {
    return "Based on comprehensive analysis:\n\n**Recommendation: APPROVE with conditions**\n\n**Strengths**:\n- Strong financial performance\n- Good promoter track record\n- Healthy cash flows\n- Adequate collateral coverage\n\n**Conditions**:\n1. Quarterly stock statements submission\n2. Minimum DSCR of 1.5x to be maintained\n3. No dividend distribution without NOC\n\n**Proposed Terms**:\n- Amount: ₹5 Cr\n- ROI: 11.5% p.a.\n- Tenure: 60 months";
  }

  if (q.includes('collateral') || q.includes('security') || q.includes('property')) {
    return "Collateral Details:\n\n**Primary Security**:\n- Hypothecation of stock & book debts\n- Value: ₹8.5 Cr (Current)\n\n**Collateral Security**:\n- Industrial property at MIDC Pune\n- Area: 15,000 sq.ft.\n- Market Value: ₹12 Cr\n- Forced Sale Value: ₹9.6 Cr\n- **LTV Ratio**: 52% (Comfortable)\n\nProperty is free from encumbrance with clear title.";
  }

  return "I can help you with information about this loan application. You can ask me about:\n\n- Credit score and bureau analysis\n- Revenue and financial performance\n- Profitability metrics\n- GST compliance\n- Bank statement analysis\n- Director/promoter background\n- Risk factors and concerns\n- Collateral details\n- Recommendation summary\n\nWhat would you like to know?";
};

interface ChatPanelProps {
  onClose?: () => void;
}

export default function ChatPanel({ onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your UW Assistant. I can help you analyze this loan application. Ask me about credit scores, financials, GST compliance, risk factors, or anything else about this case.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = getMockResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    "What's the credit score?",
    "Show revenue trends",
    "Any risk flags?",
    "Recommend decision",
  ];

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">UW Assistant</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] h-[600px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-white/20 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">UW Assistant</h3>
            <p className="text-xs text-blue-100">AI-powered analysis helper</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gradient-to-br from-violet-500 to-blue-500 text-white'
              }`}
            >
              {message.role === 'user' ? (
                <User className="w-4 h-4" />
              ) : (
                <Bot className="w-4 h-4" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-md'
                  : 'bg-white text-slate-700 rounded-tl-md shadow-sm border border-slate-200'
              }`}
            >
              <div className="text-sm whitespace-pre-wrap leading-relaxed">
                {message.content.split('**').map((part, i) =>
                  i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                )}
              </div>
              <p
                className={`text-xs mt-1 ${
                  message.role === 'user' ? 'text-blue-200' : 'text-slate-400'
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-white flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm border border-slate-200">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 2 && (
        <div className="px-4 py-2 border-t border-slate-200 bg-white">
          <p className="text-xs text-slate-500 mb-2">Suggested questions:</p>
          <div className="flex flex-wrap gap-1.5">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                className="px-2.5 py-1 text-xs bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-slate-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about this application..."
            className="flex-1 px-4 py-2.5 bg-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
