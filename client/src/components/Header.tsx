import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [segmentMenuOpen, setSegmentMenuOpen] = useState(false);

  const segmentPages = [
    { path: "/office-fit", label: "오피스 피로형", subtitle: "Ultra Fit" },
    { path: "/senior-power", label: "중장년 만성형", subtitle: "Ultra Power" },
    { path: "/active-boost", label: "활동형 직업군", subtitle: "Ultra Boost" },
    { path: "/stress-freedom", label: "스트레스형", subtitle: "Ultra Freedom" },
    { path: "/landing-test", label: "종합 케어형", subtitle: "Ultra Complete" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="text-lg md:text-xl font-bold text-primary">MOOSONGROCK</div>
            <div className="text-xs md:text-sm text-muted-foreground hidden sm:block">3MIN PATCH</div>
          </Link>

          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            <Link href="/" className="text-xs md:text-sm text-foreground hover-elevate px-2 md:px-3 py-2 rounded-md" data-testid="link-nav-home">
              제품소개
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setSegmentMenuOpen(true)}
              onMouseLeave={() => setSegmentMenuOpen(false)}
            >
              <button 
                className="text-xs md:text-sm text-foreground hover-elevate px-2 md:px-3 py-2 rounded-md flex items-center gap-1"
                data-testid="button-nav-segments"
              >
                맞춤 솔루션
                <ChevronDown className="h-3 w-3" />
              </button>
              
              {segmentMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-background border rounded-lg shadow-lg overflow-hidden z-50">
                  {segmentPages.map((page) => (
                    <Link
                      key={page.path}
                      href={page.path}
                      className="block px-4 py-3 hover-elevate border-b last:border-b-0"
                      data-testid={`link-segment-${page.path.slice(1)}`}
                    >
                      <div className="font-semibold text-sm text-foreground">{page.label}</div>
                      <div className="text-xs text-muted-foreground">{page.subtitle}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/how-to-use" className="text-xs md:text-sm text-foreground hover-elevate px-2 md:px-3 py-2 rounded-md" data-testid="link-nav-how-to-use">
              사용법
            </Link>
            <Link href="/testimonials" className="text-xs md:text-sm text-foreground hover-elevate px-2 md:px-3 py-2 rounded-md" data-testid="link-nav-testimonials">
              고객 후기
            </Link>
            <Link href="/quiz" className="text-xs md:text-sm text-foreground hover-elevate px-2 md:px-3 py-2 rounded-md" data-testid="link-nav-quiz">
              통증진단
            </Link>
            <Link href="/sample" className="text-xs md:text-sm text-foreground hover-elevate px-2 md:px-3 py-2 rounded-md" data-testid="link-nav-sample">
              샘플신청
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/affiliate" className="hidden md:block">
              <Button variant="outline" size="sm" data-testid="button-nav-affiliate">
                어필리에이트
              </Button>
            </Link>
            <Button asChild size="default" className="hidden sm:flex" data-testid="button-sample-cta">
              <Link href="/sample">무료 샘플 신청</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-2">
              <Link href="/" className="px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-mobile-home">
                제품소개
              </Link>
              
              <div className="px-4 py-2">
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">맞춤 솔루션</div>
                <div className="flex flex-col gap-1 ml-2">
                  {segmentPages.map((page) => (
                    <Link
                      key={page.path}
                      href={page.path}
                      className="px-3 py-2 text-sm hover-elevate rounded-md"
                      data-testid={`link-mobile-${page.path.slice(1)}`}
                    >
                      <div className="font-semibold">{page.label}</div>
                      <div className="text-xs text-muted-foreground">{page.subtitle}</div>
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/how-to-use" className="px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-mobile-how-to-use">
                사용법
              </Link>
              <Link href="/testimonials" className="px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-mobile-testimonials">
                고객 후기
              </Link>
              <Link href="/quiz" className="px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-mobile-quiz">
                통증진단
              </Link>
              <Link href="/sample" className="px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-mobile-sample">
                샘플신청
              </Link>
              <Link href="/affiliate" className="px-4 py-2 text-sm hover-elevate rounded-md" data-testid="link-mobile-affiliate">
                어필리에이트
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
