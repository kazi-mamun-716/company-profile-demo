import Link from "next/link";
import { MessageSquare, Home } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative text-center max-w-lg mx-auto px-6">
        {/* Large 404 text */}
        <div className="text-[10rem] sm:text-[14rem] font-bold leading-none bg-gradient-to-r from-primary via-primary/60 to-purple-500 bg-clip-text text-transparent select-none">
          404
        </div>

        {/* Decorative line */}
        <div className="h-px w-24 bg-gradient-to-r from-primary to-purple-500 mx-auto my-8 rounded-full" />

        {/* Message */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-10 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. 
          Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <Button size="lg" className="shadow-lg shadow-primary/25">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" size="lg">
              <MessageSquare className="mr-2 h-4 w-4" />
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">Popular pages</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { href: "/services", label: "Services" },
              { href: "/projects", label: "Projects" },
              { href: "/blog", label: "Blog" },
              { href: "/careers", label: "Careers" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4 decoration-primary/30 hover:decoration-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
