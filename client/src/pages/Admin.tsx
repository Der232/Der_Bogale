import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Lock, Mail, User, Clock, ArrowLeft, Inbox } from "lucide-react";
import { Link } from "wouter";
import type { Message } from "@shared/schema";

const ADMIN_PASSWORD = "dereje2024";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const { data: messages = [], isLoading } = useQuery<Message[]>({
    queryKey: ["/api/admin/messages"],
    enabled: authenticated,
  });

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Admin Access</h1>
            <p className="text-muted-foreground text-sm mt-1">Enter your password to view messages</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                data-testid="input-admin-password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {error && (
                <p className="text-destructive text-sm mt-2" data-testid="text-admin-error">{error}</p>
              )}
            </div>
            <button
              data-testid="button-admin-login"
              type="submit"
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Login
            </button>
          </form>

          <div className="text-center mt-6">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1">
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground mt-1">Contact Messages</p>
          </div>
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-28 rounded-xl bg-card border border-border animate-pulse" />
            ))}
          </div>
        ) : messages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-muted-foreground"
          >
            <Inbox className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="text-lg font-medium">No messages yet</p>
            <p className="text-sm mt-1">When visitors submit the contact form, messages will appear here.</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                data-testid={`card-message-${msg.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-card border border-border rounded-xl p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    <span data-testid={`text-name-${msg.id}`} className="font-medium text-foreground">{msg.name}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${msg.email}`} className="hover:text-primary transition-colors" data-testid={`link-email-${msg.id}`}>{msg.email}</a>
                  </span>
                  {msg.createdAt && (
                    <span className="flex items-center gap-1.5 ml-auto">
                      <Clock className="w-4 h-4" />
                      <span data-testid={`text-date-${msg.id}`}>{new Date(msg.createdAt).toLocaleString()}</span>
                    </span>
                  )}
                </div>
                <p data-testid={`text-message-${msg.id}`} className="text-foreground leading-relaxed">{msg.message}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
