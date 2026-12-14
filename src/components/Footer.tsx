import React from 'react';
import {Github, Twitter, Linkedin, Atom } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-4 border-t">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex flex-row md:justify-normal justify-center items-center">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center mr-2">
                  <div className="rotate-12"><Atom size={20} strokeWidth={1}/></div>
                </div>
                <h1 className="font-normal brand">atomic</h1>
              </div>
              <p className="text-sm text-muted-foreground">
                © 2025 atomic. All rights reserved.
              </p>
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;