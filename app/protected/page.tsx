'use client';

import { useState } from 'react';
import { Bot, Zap, Brain, ArrowRight, MessageSquare, X, Info } from 'lucide-react';

export default function ProtectedPage() {
  const [selectedBot, setSelectedBot] = useState<string | null>(null);

  const bots = [
    {
      id: 'social-bot',
      name: 'Social Media',
      description: 'Automate posts across platforms and manage',
      icon: Bot,
      telegramLink: 'https://t.me/iqqi_social_bot'
    },
    {
      id: 'sales-bot',
      name: 'Lead Generator',
      description: 'Capture and qualify leads from multiple sources automatically',
      icon: Zap,
      telegramLink: 'https://t.me/iqqi_sales_bot'
    },
    {
      id: 'support-bot',
      name: 'Customer Support',
      description: 'Handle routine inquiries and escalate complex issues',
      icon: Brain,
      telegramLink: 'https://t.me/iqqi_support_bot'
    }
  ];

  const handleTelegramConnect = (botId: string) => {
    const bot = bots.find(b => b.id === botId);
    if (bot) {
      window.open(bot.telegramLink, '_blank', 'noopener,noreferrer');
    }
    setSelectedBot(null);
  };

  const SelectedBotIcon = selectedBot ? bots.find(b => b.id === selectedBot)?.icon : null;

  return (
    <div className="flex-1 w-full flex flex-col gap-10 px-4 py-8 max-w-7xl mx-auto">
      {/* Hero section - Minimalist */}
      <div className="text-center py-6">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-black to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
          TRY NOW!
        </h1>
      </div>

      {/* Grid of bots - High contrast design */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {bots.map((bot) => {
          const Icon = bot.icon;
          return (
            <div 
              key={bot.id} 
              className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-300 bg-white dark:bg-zinc-900"
            >
              <div className="p-8">
                <div className="w-16 h-16 rounded-2xl bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center mb-7 border border-zinc-200 dark:border-zinc-800">
                  <Icon className="h-8 w-8 text-black dark:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-black dark:text-white mb-3">{bot.name}</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">{bot.description}</p>
                <button
                  onClick={() => setSelectedBot(bot.id)}
                  className="w-full bg-black dark:bg-white text-white dark:text-black font-medium py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-3 hover:bg-zinc-900 dark:hover:bg-zinc-100 border border-black dark:border-white"
                >
                  <MessageSquare className="h-5 w-5" />
                  Connect to Telegram
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Instructions section - Clean design */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-7 bg-zinc-50 dark:bg-zinc-900/50">
        <h2 className="font-bold text-xl mb-4 flex items-center gap-3 text-black dark:text-white">
          <Info className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
          How It Works
        </h2>
        <ol className="list-decimal list-inside space-y-3 text-zinc-700 dark:text-zinc-300 pl-1">
          <li>Click "Connect to Telegram" on your preferred bot</li>
          <li>A secure Telegram link will open in a new tab</li>
          <li>Authenticate with Telegram and follow setup instructions</li>
          <li>Your bot will be active within minutes</li>
        </ol>
      </div>

      {/* Modal - Minimalist implementation */}
      {selectedBot && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedBot(null)}
          >
            <div 
              className="bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-md relative border border-zinc-200 dark:border-zinc-800"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedBot(null)}
                className="absolute right-5 top-5 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="p-8 pt-10">
                <div className="flex items-center gap-4 mb-6">
                  {SelectedBotIcon && (
                    <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
                      <SelectedBotIcon className="h-6 w-6 text-black dark:text-white" />
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-black dark:text-white">
                    Telegram Connection
                  </h2>
                </div>
                
                <p className="text-zinc-700 dark:text-zinc-300 mb-7">
                  To activate this bot, connect it to your Telegram account.
                </p>

                <div className="mb-8">
                  <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 bg-zinc-50 dark:bg-zinc-900/50">
                    <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-2">Secure Link:</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 break-all font-mono">
                      {bots.find(b => b.id === selectedBot)?.telegramLink}
                    </p>
                  </div>
                  
                  <div className="mt-6 p-5 bg-black/5 dark:bg-white/5 rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-zinc-700 dark:text-zinc-300 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-zinc-700 dark:text-zinc-300">
                        Clicking "Connect Bot" will open a secure Telegram tab. 
                        <strong className="font-medium ml-1">Never share passwords or sensitive information.</strong>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-4">
                  <button
                    onClick={() => setSelectedBot(null)}
                    className="w-full sm:w-auto px-6 py-3 border border-zinc-300 dark:border-zinc-600 rounded-xl text-zinc-700 dark:text-zinc-200 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleTelegramConnect(selectedBot)}
                    className="w-full sm:w-auto px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-medium rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:bg-zinc-900 dark:hover:bg-zinc-100 border border-black dark:border-white"
                  >
                    Connect Bot
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}