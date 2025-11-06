import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package } from "lucide-react";
import type { SampleRequest } from "@shared/schema";

export default function Admin() {
  const { data: requests, isLoading } = useQuery<SampleRequest[]>({
    queryKey: ["/api/sample-requests"],
  });

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPainAreaLabel = (value: string) => {
    const labels: Record<string, string> = {
      neck: "목·어깨",
      back: "허리",
      knee: "무릎",
      wrist: "손목",
      all: "전신"
    };
    return labels[value] || value;
  };

  const getJobTypeLabel = (value: string) => {
    const labels: Record<string, string> = {
      office: "사무직",
      driver: "운전·배송",
      care: "간호·돌봄",
      beauty: "미용·치과",
      other: "기타"
    };
    return labels[value] || value;
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">관리자 대시보드</h1>
            <p className="text-muted-foreground">샘플 신청 현황</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 신청 건수</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-total-requests">
                  {requests?.length || 0}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">오늘 신청</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-today-requests">
                  {requests?.filter(r => {
                    const today = new Date().toDateString();
                    return new Date(r.createdAt).toDateString() === today;
                  }).length || 0}
                </div>
              </CardContent>
            </Card>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">로딩 중...</p>
            </div>
          ) : requests && requests.length > 0 ? (
            <div className="space-y-4">
              {requests.map((request, index) => (
                <Card key={request.id} data-testid={`card-request-${index}`}>
                  <CardContent className="p-6">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">신청자</p>
                        <p className="font-semibold text-foreground">{request.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">연락처</p>
                        <p className="text-sm text-foreground">{request.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">통증 부위</p>
                        <p className="text-sm text-foreground">{request.painArea ? getPainAreaLabel(request.painArea) : '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">직업</p>
                        <p className="text-sm text-foreground">{request.jobType ? getJobTypeLabel(request.jobType) : '-'}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-sm text-muted-foreground mb-1">이메일</p>
                        <p className="text-sm text-foreground">{request.email}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-sm text-muted-foreground mb-1">신청일</p>
                        <p className="text-sm text-foreground">{formatDate(request.createdAt)}</p>
                      </div>
                      <div className="sm:col-span-2 lg:col-span-4">
                        <p className="text-sm text-muted-foreground mb-1">주소</p>
                        <p className="text-sm text-foreground">{request.address}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">아직 신청 내역이 없습니다</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
