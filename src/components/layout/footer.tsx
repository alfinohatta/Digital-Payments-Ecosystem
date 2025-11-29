
'use client';
import { useState, useEffect } from 'react';
import { Wind } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-muted py-8">
      <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
        <div className="flex justify-center items-center mb-4">
            <Link href="#home" className="flex items-center gap-2 font-bold text-lg text-foreground">
                <Wind className="h-6 w-6 text-primary" />
                <span>CentiVerse</span>
            </Link>
        </div>
        <p className="text-sm">
          &copy; {currentYear} CentiVerse. All Rights Reserved.
        </p>
        <p className="mt-2 text-xs">
          Centi is a regulated financial intermediary under Swiss law. Member of VQF.
        </p>
      </div>
    </footer>
  );
}
