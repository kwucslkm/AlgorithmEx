import Layout from '@/components/layout/Layout'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Users, FileText, Shield, Zap } from 'lucide-react'

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          현대적인 회원제 게시판
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Next.js와 Prisma를 사용하여 구축된 안전하고 빠른 게시판 시스템입니다.
          회원가입하고 다양한 주제로 소통해보세요.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/register">
            <Button size="lg">
              회원가입하기
            </Button>
          </Link>
          <Link href="/posts">
            <Button variant="outline" size="lg">
              게시판 둘러보기
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
        <div className="text-center">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">회원 관리</h3>
          <p className="text-gray-600">
            안전한 회원가입 및 로그인 시스템으로 사용자 정보를 보호합니다.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">게시판</h3>
          <p className="text-gray-600">
            직관적인 인터페이스로 글을 작성하고 댓글로 소통할 수 있습니다.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">보안</h3>
          <p className="text-gray-600">
            비밀번호 암호화와 JWT 토큰을 사용한 안전한 인증 시스템입니다.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-orange-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">빠른 성능</h3>
          <p className="text-gray-600">
            Next.js와 PostgreSQL로 구축되어 빠르고 안정적인 성능을 제공합니다.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          지금 시작해보세요
        </h2>
        <p className="text-gray-600 mb-6">
          무료로 회원가입하고 다른 사용자들과 소통을 시작해보세요.
        </p>
        <Link href="/auth/register">
          <Button size="lg">
            무료 회원가입
          </Button>
        </Link>
      </div>
    </Layout>
  )
}