import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Copy, Mail, Share2, LogOut, TrendingUp, Users, DollarSign, BarChart3, Download, Video, Image as ImageIcon, ExternalLink, Calendar } from "lucide-react";
import { SiKakaotalk, SiFacebook } from "react-icons/si";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface Affiliate {
  id: string;
  userId: string;
  referralCode: string;
  name: string;
  email: string;
  phone: string | null;
  bankName: string | null;
  bankAccount: string | null;
  accountHolder: string | null;
  commissionRate: string;
  status: string;
  createdAt: string;
}

interface Stats {
  totalClicks: number;
  totalConversions: number;
  pendingCommission: string;
  paidCommission: string;
}

interface PerformanceData {
  date: string;
  clicks: number;
  conversions: number;
}

export default function AffiliateDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showSetup, setShowSetup] = useState(false);
  const [affiliateData, setAffiliateData] = useState({
    name: "",
    email: "",
    phone: "",
    bankName: "",
    bankAccount: "",
    accountHolder: "",
  });

  useEffect(() => {
    if (!user) {
      setLocation("/auth");
    }
  }, [user, setLocation]);

  const { data: affiliate, isLoading: affiliateLoading } = useQuery<Affiliate>({
    queryKey: ["/api/affiliates/user", user?.id],
    enabled: !!user,
  });

  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/affiliates", affiliate?.id, "stats"],
    enabled: !!affiliate,
  });

  const { data: performanceData = [] } = useQuery<PerformanceData[]>({
    queryKey: ["/api/affiliates", affiliate?.id, "performance"],
    enabled: !!affiliate,
  });

  const { data: conversions = [] } = useQuery<any[]>({
    queryKey: ["/api/referrals/conversions", affiliate?.id],
    enabled: !!affiliate,
  });

  const createAffiliateMutation = useMutation({
    mutationFn: async (data: typeof affiliateData) => {
      const res = await apiRequest("POST", "/api/affiliates", {
        userId: user?.id,
        ...data,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/affiliates/user", user?.id] });
      toast({
        title: "어필리에이트 등록 완료",
        description: "이제 레퍼럴 링크를 공유할 수 있습니다!",
      });
      setShowSetup(false);
    },
    onError: (error: Error) => {
      toast({
        title: "등록 실패",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleLogout = () => {
    logout();
    setLocation("/auth");
  };

  const handleSetup = (e: React.FormEvent) => {
    e.preventDefault();
    createAffiliateMutation.mutate(affiliateData);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "복사 완료",
      description: "클립보드에 복사되었습니다",
    });
  };

  const shareViaEmail = (referralCode: string) => {
    const url = `${window.location.origin}/?ref=${referralCode}`;
    const subject = "MOOSONGROCK 3MIN PATCH - 혁신적인 통증 완화 솔루션";
    const body = `안녕하세요!\n\n3분 만에 효과를 느낄 수 있는 MOOSONGROCK 3MIN PATCH를 소개합니다.\n\n아래 링크에서 무료 샘플을 신청하실 수 있습니다:\n${url}\n\n건강한 하루 되세요!`;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const shareViaKakao = (referralCode: string) => {
    const url = `${window.location.origin}/?ref=${referralCode}`;
    window.open(`https://sharer.kakao.com/talk/friends/picker/link?app_key=YOUR_APP_KEY&url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareViaLine = (referralCode: string) => {
    const url = `${window.location.origin}/?ref=${referralCode}`;
    const text = "MOOSONGROCK 3MIN PATCH - 3분 만에 느껴지는 통증 완화 효과!";
    window.open(`https://line.me/R/msg/text/?${encodeURIComponent(`${text} ${url}`)}`, '_blank');
  };

  const shareViaBand = (referralCode: string) => {
    const url = `${window.location.origin}/?ref=${referralCode}`;
    const text = "MOOSONGROCK 3MIN PATCH 추천합니다!";
    window.open(`http://www.band.us/plugin/share?body=${encodeURIComponent(text)}&route=${encodeURIComponent(url)}`, '_blank');
  };

  const shareViaFacebook = (referralCode: string) => {
    const url = `${window.location.origin}/?ref=${referralCode}`;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const shareViaX = (referralCode: string) => {
    const url = `${window.location.origin}/?ref=${referralCode}`;
    const text = "MOOSONGROCK 3MIN PATCH - 3분 만에 느껴지는 통증 완화 효과!";
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
  };

  if (!user) return null;
  if (affiliateLoading) return <div className="p-8">로딩 중...</div>;

  if (!affiliate || showSetup) {
    return (
      <div className="min-h-screen bg-muted/30 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <Card>
            <CardHeader>
              <CardTitle data-testid="heading-setup">어필리에이트 설정</CardTitle>
              <CardDescription>어필리에이트로 등록하여 레퍼럴 링크를 받으세요</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSetup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">이름 *</Label>
                  <Input
                    id="name"
                    value={affiliateData.name}
                    onChange={(e) => setAffiliateData({ ...affiliateData, name: e.target.value })}
                    placeholder="홍길동"
                    required
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">이메일 *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={affiliateData.email}
                    onChange={(e) => setAffiliateData({ ...affiliateData, email: e.target.value })}
                    placeholder="example@email.com"
                    required
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">전화번호</Label>
                  <Input
                    id="phone"
                    value={affiliateData.phone}
                    onChange={(e) => setAffiliateData({ ...affiliateData, phone: e.target.value })}
                    placeholder="010-1234-5678"
                    data-testid="input-phone"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankName">은행</Label>
                    <Input
                      id="bankName"
                      value={affiliateData.bankName}
                      onChange={(e) => setAffiliateData({ ...affiliateData, bankName: e.target.value })}
                      placeholder="국민은행"
                      data-testid="input-bank-name"
                    />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="bankAccount">계좌번호</Label>
                    <Input
                      id="bankAccount"
                      value={affiliateData.bankAccount}
                      onChange={(e) => setAffiliateData({ ...affiliateData, bankAccount: e.target.value })}
                      placeholder="123456-78-901234"
                      data-testid="input-bank-account"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountHolder">예금주</Label>
                  <Input
                    id="accountHolder"
                    value={affiliateData.accountHolder}
                    onChange={(e) => setAffiliateData({ ...affiliateData, accountHolder: e.target.value })}
                    placeholder="홍길동"
                    data-testid="input-account-holder"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={createAffiliateMutation.isPending}
                    data-testid="button-setup-submit"
                  >
                    {createAffiliateMutation.isPending ? "등록 중..." : "등록하기"}
                  </Button>
                  {affiliate && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowSetup(false)}
                      data-testid="button-setup-cancel"
                    >
                      취소
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const referralUrl = `${window.location.origin}/?ref=${affiliate.referralCode}`;
  const personalLandingUrl = `${window.location.origin}/ref/${affiliate.referralCode}`;
  
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold" data-testid="heading-dashboard">인플루언서 대시보드</h1>
            <p className="text-sm text-muted-foreground">{affiliate.name}님 환영합니다</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" data-testid="button-home">홈으로</Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              로그아웃
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-4" data-testid="tabs-main">
            <TabsTrigger value="dashboard" data-testid="tab-dashboard">대시보드</TabsTrigger>
            <TabsTrigger value="materials" data-testid="tab-materials">홍보자료</TabsTrigger>
            <TabsTrigger value="settlement" data-testid="tab-settlement">정산</TabsTrigger>
            <TabsTrigger value="settings" data-testid="tab-settings">설정</TabsTrigger>
          </TabsList>

          {/* 대시보드 탭 */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* 통계 카드 */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card className="hover-elevate" data-testid="stat-clicks">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">총 클릭</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold" data-testid="text-click-count">
                    {stats?.totalClicks || 0}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">전체 클릭 수</p>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="stat-conversions">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">총 전환</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary" data-testid="text-conversion-count">
                    {stats?.totalConversions || 0}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">샘플 신청 완료</p>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="stat-pending">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">대기 중</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-500" data-testid="text-pending-commission">
                    ₩{Number(stats?.pendingCommission || 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">정산 대기 금액</p>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="stat-paid">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">지급 완료</CardTitle>
                  <DollarSign className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-500" data-testid="text-paid-commission">
                    ₩{Number(stats?.paidCommission || 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">누적 지급 금액</p>
                </CardContent>
              </Card>
            </div>

            {/* 성과 그래프 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  일별 성과 추이
                </CardTitle>
                <CardDescription>최근 7일간 클릭 및 전환 현황</CardDescription>
              </CardHeader>
              <CardContent>
                {performanceData.length === 0 ? (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>아직 성과 데이터가 없습니다</p>
                      <p className="text-sm mt-2">레퍼럴 링크를 공유하면 데이터가 표시됩니다</p>
                    </div>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="clicks" stroke="hsl(var(--primary))" name="클릭 수" />
                      <Line type="monotone" dataKey="conversions" stroke="hsl(var(--chart-2))" name="전환 수" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>

            {/* 레퍼럴 링크 */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>일반 레퍼럴 링크</CardTitle>
                  <CardDescription>홈페이지로 연결되는 링크</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={referralUrl}
                      readOnly
                      className="text-sm"
                      data-testid="input-referral-url"
                    />
                    <Button
                      onClick={() => copyToClipboard(referralUrl)}
                      data-testid="button-copy-url"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ExternalLink className="h-5 w-5 text-primary" />
                    나만의 전용 랜딩페이지
                  </CardTitle>
                  <CardDescription>개인화된 추천 페이지</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={personalLandingUrl}
                      readOnly
                      className="text-sm font-semibold"
                      data-testid="input-landing-url"
                    />
                    <Button
                      onClick={() => copyToClipboard(personalLandingUrl)}
                      variant="default"
                      data-testid="button-copy-landing"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <Link href={`/ref/${affiliate.referralCode}`}>
                    <Button variant="outline" className="w-full" data-testid="button-preview-landing">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      미리보기
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* SNS 공유 */}
            <Card>
              <CardHeader>
                <CardTitle>SNS 공유하기</CardTitle>
                <CardDescription>다양한 채널로 레퍼럴 링크를 공유하세요</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  <Button
                    variant="outline"
                    onClick={() => shareViaEmail(affiliate.referralCode)}
                    className="flex flex-col gap-2 h-auto py-4"
                    data-testid="button-share-email"
                  >
                    <Mail className="h-6 w-6" />
                    <span className="text-xs">이메일</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => shareViaKakao(affiliate.referralCode)}
                    className="flex flex-col gap-2 h-auto py-4"
                    data-testid="button-share-kakao"
                  >
                    <SiKakaotalk className="h-6 w-6" />
                    <span className="text-xs">카카오톡</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => shareViaLine(affiliate.referralCode)}
                    className="flex flex-col gap-2 h-auto py-4"
                    data-testid="button-share-line"
                  >
                    <Share2 className="h-6 w-6" />
                    <span className="text-xs">LINE</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => shareViaBand(affiliate.referralCode)}
                    className="flex flex-col gap-2 h-auto py-4"
                    data-testid="button-share-band"
                  >
                    <Share2 className="h-6 w-6" />
                    <span className="text-xs">BAND</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => shareViaFacebook(affiliate.referralCode)}
                    className="flex flex-col gap-2 h-auto py-4"
                    data-testid="button-share-facebook"
                  >
                    <SiFacebook className="h-6 w-6" />
                    <span className="text-xs">Facebook</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => shareViaX(affiliate.referralCode)}
                    className="flex flex-col gap-2 h-auto py-4"
                    data-testid="button-share-x"
                  >
                    <Share2 className="h-6 w-6" />
                    <span className="text-xs">X (Twitter)</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 홍보자료 탭 */}
          <TabsContent value="materials" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  홍보 동영상
                </CardTitle>
                <CardDescription>유튜브, 인스타그램에 활용할 수 있는 홍보 영상</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">제품 소개 영상</p>
                    <p className="text-xs text-muted-foreground mt-1">30초 버전</p>
                  </div>
                </div>
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">사용 방법 영상</p>
                    <p className="text-xs text-muted-foreground mt-1">1분 버전</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  홍보 배너
                </CardTitle>
                <CardDescription>SNS, 블로그에 사용할 수 있는 이미지 자료</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      다운로드
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 정산 탭 */}
          <TabsContent value="settlement" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  정산 내역
                </CardTitle>
                <CardDescription>커미션 지급 현황을 확인하세요</CardDescription>
              </CardHeader>
              <CardContent>
                {conversions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>아직 전환 내역이 없습니다</p>
                    <p className="text-sm mt-2">레퍼럴 링크를 공유하여 첫 전환을 만들어보세요!</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {conversions.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                        <div>
                          <p className="font-medium">전환 #{item.id.slice(0, 8)}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(item.convertedAt).toLocaleDateString('ko-KR')}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className="font-bold text-lg">₩{Number(item.commissionAmount).toLocaleString()}</p>
                          <Badge variant={item.status === "paid" ? "default" : "secondary"}>
                            {item.status === "paid" ? "지급완료" : "대기중"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 설정 탭 */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>계정 정보</CardTitle>
                    <CardDescription>어필리에이트 정보 및 정산 계좌</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setShowSetup(true)} data-testid="button-edit-account">
                    수정
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">이름</p>
                    <p className="font-medium" data-testid="text-name">{affiliate.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">이메일</p>
                    <p className="font-medium" data-testid="text-email">{affiliate.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">전화번호</p>
                    <p className="font-medium" data-testid="text-phone">{affiliate.phone || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">레퍼럴 코드</p>
                    <p className="font-bold text-primary" data-testid="text-referral-code">{affiliate.referralCode}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-muted-foreground">정산 계좌</p>
                    <p className="font-medium" data-testid="text-bank">
                      {affiliate.bankName && affiliate.bankAccount 
                        ? `${affiliate.bankName} ${affiliate.bankAccount} (${affiliate.accountHolder})`
                        : "-"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
