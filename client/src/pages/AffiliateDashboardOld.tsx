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
import { Copy, Mail, Share2, LogOut, TrendingUp, Users, DollarSign, BarChart3, Download, Video, Image as ImageIcon, ExternalLink } from "lucide-react";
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
  
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold" data-testid="heading-dashboard">어필리에이트 대시보드</h1>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              <Button variant="ghost" data-testid="button-home">홈으로</Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout} data-testid="button-logout">
              <LogOut className="h-4 w-4 mr-2" />
              로그아웃
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="hover-elevate" data-testid="stat-clicks">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">클릭 수</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-click-count">
                {stats?.totalClicks || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="stat-conversions">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">전환 수</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-conversion-count">
                {stats?.totalConversions || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="stat-pending">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">대기 중 커미션</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-pending-commission">
                ₩{Number(stats?.pendingCommission || 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="stat-paid">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">지급 완료 커미션</CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary" data-testid="text-paid-commission">
                ₩{Number(stats?.paidCommission || 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Referral Link */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="heading-referral">레퍼럴 링크</CardTitle>
            <CardDescription>이 링크를 공유하여 고객을 유치하세요 (커미션: {affiliate.commissionRate}%)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={referralUrl}
                readOnly
                data-testid="input-referral-url"
              />
              <Button
                onClick={() => copyToClipboard(referralUrl)}
                data-testid="button-copy-url"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              <Label>레퍼럴 코드</Label>
              <div className="flex gap-2">
                <Input
                  value={affiliate.referralCode}
                  readOnly
                  data-testid="input-referral-code"
                />
                <Button
                  onClick={() => copyToClipboard(affiliate.referralCode)}
                  data-testid="button-copy-code"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SNS Share */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="heading-share">SNS 공유하기</CardTitle>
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

        {/* Account Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle data-testid="heading-account">계정 정보</CardTitle>
                <CardDescription>어필리에이트 정보 및 정산 계좌</CardDescription>
              </div>
              <Button variant="outline" onClick={() => setShowSetup(true)} data-testid="button-edit-account">
                수정
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-4">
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
      </main>
    </div>
  );
}
