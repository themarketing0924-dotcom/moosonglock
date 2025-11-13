import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-foreground mb-4">MOOSONGROCK 3MIN PATCH</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              세계 유일 무송석 원료로 만든 프리미엄 웰니스 패치
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">바로가기</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary" data-testid="link-footer-home">
                  제품소개
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="text-sm text-muted-foreground hover:text-primary" data-testid="link-footer-quiz">
                  통증진단
                </Link>
              </li>
              <li>
                <Link href="/sample" className="text-sm text-muted-foreground hover:text-primary" data-testid="link-footer-sample">
                  샘플신청
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">고객지원</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                이메일: support@ultramusong.kr
              </li>
              <li className="text-sm text-muted-foreground">
                전화: 1588-0000
              </li>
              <li className="text-sm text-muted-foreground">
                평일 09:00 - 18:00
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">보증</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">14일 체감 보장제</li>
              <li className="text-sm text-muted-foreground">100% 환불 보장</li>
              <li className="text-sm text-muted-foreground">피부 트러블 교환</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 MOOSONGROCK. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button className="text-sm text-muted-foreground hover:text-primary" data-testid="link-privacy">
                개인정보처리방침
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary" data-testid="link-terms">
                이용약관
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
