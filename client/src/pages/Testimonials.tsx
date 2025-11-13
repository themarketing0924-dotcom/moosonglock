import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Star, Quote, Award, Users } from "lucide-react";

export default function Testimonials() {
  const pageTitle = "고객 후기 | 3분 만에 체감하는 실제 변화 | MOOSONGROCK";
  const pageDescription = "MOOSONGROCK 3MIN PATCH를 실제로 사용한 고객들의 진솔한 후기를 확인하세요. 국가대표 선수부터 일반 사용자까지, 3분 만에 느껴지는 놀라운 효과를 영상으로 만나보세요.";

  const videoTestimonials = [
    {
      id: "6n5OQQQflG8",
      title: "국가대표 선수 후기",
      description: "국가대표 선수가 직접 경험한 MOOSONGROCK의 놀라운 효과"
    },
    {
      id: "muRUvKdCmmg",
      title: "실제 사용자 광고",
      description: "일상에서 느끼는 즉각적인 통증 완화 효과"
    }
  ];

  const textTestimonials = [
    {
      name: "김민수",
      age: "35세",
      occupation: "IT 개발자",
      rating: 5,
      comment: "하루 종일 앉아서 일하다 보니 어깨와 목이 항상 뻐근했어요. MOOSONGROCK를 붙이고 정말 3분도 안 돼서 뻐근함이 사라지더라고요. 이제 필수품이 되었습니다!",
      effect: "목·어깨 통증 완화"
    },
    {
      name: "박지영",
      age: "52세",
      occupation: "주부",
      rating: 5,
      comment: "무릎 통증 때문에 계단 오르내리기가 너무 힘들었는데, 이 패치를 붙이고 나서는 산책도 자주 나가게 되었어요. 약이 아니라서 부담 없이 사용할 수 있어요.",
      effect: "무릎 통증 완화"
    },
    {
      name: "이성훈",
      age: "28세",
      occupation: "택배 기사",
      rating: 5,
      comment: "무거운 짐을 자주 들다 보니 허리가 항상 아팠습니다. MOOSONGROCK는 정말 빠르게 효과가 나타나서 일하는 동안 큰 도움이 됩니다. 동료들에게도 추천했어요!",
      effect: "허리 통증 완화"
    },
    {
      name: "최은미",
      age: "41세",
      occupation: "요가 강사",
      rating: 5,
      comment: "스트레스성 두통이 자주 와서 고생했는데, 관자놀이에 붙이면 금방 편해지더라고요. 수업 전에 붙이면 하루 종일 컨디션이 좋아요.",
      effect: "두통·스트레스 완화"
    }
  ];

  const stats = [
    { icon: Users, label: "누적 사용자", value: "50,000+" },
    { icon: Star, label: "평균 만족도", value: "4.9/5.0" },
    { icon: Award, label: "재구매율", value: "92%" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="MOOSONGROCK 후기, 3분패치 후기, 고객 리뷰, 통증 완화 후기, 무송석 패치 사용기, 국가대표 후기, 실제 효과" />
        
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:site_name" content="MOOSONGROCK 3MIN PATCH" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "MOOSONGROCK 3MIN PATCH",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "50000"
            }
          })}
        </script>
      </Helmet>

      <Header />

      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6" data-testid="heading-hero">
              고객 후기
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-description">
              MOOSONGROCK 3MIN PATCH를<br className="sm:hidden" />
              직접 사용한 고객들의<br className="sm:hidden" />
              진솔한 이야기
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center" data-testid={`card-stat-${index}`}>
                  <CardContent className="p-8">
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <stat.icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2" data-testid={`text-stat-value-${index}`}>{stat.value}</div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="heading-video-testimonials">
                영상으로 보는<br className="sm:hidden" />
                실제 고객 후기
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-video-description">
                직접 경험한 분들의<br className="sm:hidden" />
                생생한 후기를<br className="sm:hidden" />
                영상으로 확인하세요
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
              {videoTestimonials.map((video) => (
                <Card key={video.id} className="overflow-hidden" data-testid={`card-video-${video.id}`}>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-foreground mb-2" data-testid={`heading-video-title-${video.id}`}>{video.title}</h3>
                      <p className="text-sm text-muted-foreground" data-testid={`text-video-description-${video.id}`}>{video.description}</p>
                    </div>
                    
                    {/* YouTube Shorts Embed - 9:16 Aspect Ratio */}
                    <div className="relative w-full max-w-sm mx-auto" style={{ paddingTop: '177.77%' }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        data-testid={`iframe-video-${video.id}`}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Text Testimonials Section */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="heading-text-testimonials">
                실제 사용자<br className="sm:hidden" />
                생생 후기
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-text-description">
                다양한 분야에서<br className="sm:hidden" />
                활동하시는 고객들의<br className="sm:hidden" />
                진솔한 경험담
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {textTestimonials.map((testimonial, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Quote className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-foreground" data-testid={`text-testimonial-name-${index}`}>{testimonial.name}</h3>
                          <span className="text-sm text-muted-foreground" data-testid={`text-testimonial-age-${index}`}>({testimonial.age})</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2" data-testid={`text-testimonial-occupation-${index}`}>{testimonial.occupation}</p>
                        <div className="flex gap-0.5" data-testid={`rating-testimonial-${index}`}>
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed mb-4" data-testid={`text-testimonial-comment-${index}`}>
                      "{testimonial.comment}"
                    </p>
                    
                    <div className="pt-4 border-t">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm font-medium text-primary" data-testid={`text-testimonial-effect-${index}`}>{testimonial.effect}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="heading-cta">
              당신도 3분 만에<br className="sm:hidden" />
              변화를 경험하세요
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
              50,000명이 넘는 고객들이<br className="sm:hidden" />
              이미 경험한<br className="sm:hidden" />
              MOOSONGROCK의 놀라운 효과
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" data-testid="button-cta-sample">
                <Link href="/sample">무료 샘플 신청하기</Link>
              </Button>
              <Button asChild variant="outline" size="lg" data-testid="button-cta-quiz">
                <Link href="/quiz">내 통증 진단하기</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
