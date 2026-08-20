import Link from "next/link";
import { Sparkles, Globe, Shield, CheckCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/60">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-400 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-bold text-lg text-white">
                Bestorespeace <span className="text-cyan-400">AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              The premium global AI tools platform for e-commerce brands, marketers, and digital creators across the USA, UK, Canada, and Europe. Generate high-converting ad copy and product listings in seconds.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              All AI Models & Credit Systems Operational (99.99%)
            </div>
          </div>

          {/* AI Tools Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">AI Tools</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/tools/ai-ad-generator" className="hover:text-cyan-400 transition-colors">
                  AI Ad Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/product-description-generator" className="hover:text-cyan-400 transition-colors">
                  Product Description Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/facebook-ad-generator" className="hover:text-cyan-400 transition-colors">
                  Facebook Ad Writer
                </Link>
              </li>
              <li>
                <Link href="/tools/instagram-caption-generator" className="hover:text-cyan-400 transition-colors">
                  Instagram Caption AI
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-cyan-400 transition-colors font-medium text-cyan-400">
                  View All Tools →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/pricing" className="hover:text-cyan-400 transition-colors">
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-cyan-400 transition-colors">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-cyan-400 transition-colors">
                  Generation History
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">
                  About Bestorespeace
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Compliance & Regions */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal & Global</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li className="pt-2 flex items-center gap-1.5 text-xs text-slate-400">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                US • UK • CA • EU Optimized
              </li>
              <li className="flex items-center gap-1.5 text-xs text-slate-400">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                Enterprise Security & RLS
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Bestorespeace AI. All rights reserved. Built for high performance global e-commerce.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/contact" className="hover:underline">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
