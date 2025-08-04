export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">회원제 게시판</h3>
            <p className="text-gray-400 text-sm">
              Next.js와 Prisma를 사용한 현대적인 회원제 게시판 시스템입니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">빠른 링크</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/posts" className="hover:text-white transition-colors">
                  게시판
                </a>
              </li>
              <li>
                <a href="/users" className="hover:text-white transition-colors">
                  회원 목록
                </a>
              </li>
              <li>
                <a href="/auth/register" className="hover:text-white transition-colors">
                  회원가입
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">문의</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>이메일: admin@example.com</li>
              <li>전화: 02-1234-5678</li>
              <li>주소: 서울시 강남구 테헤란로</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 회원제 게시판. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}