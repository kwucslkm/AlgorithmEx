import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyJWT } from '@/lib/auth'
import { updatePostSchema } from '@/lib/validations'

// Get post by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Increment view count
    const post = await prisma.post.update({
      where: { id: params.id },
      data: { views: { increment: 1 } },
      select: {
        id: true,
        title: true,
        content: true,
        published: true,
        views: true,
        createdAt: true,
        updatedAt: true,
        author: {
          select: {
            id: true,
            username: true,
            name: true,
            avatar: true,
          }
        },
        comments: {
          select: {
            id: true,
            content: true,
            createdAt: true,
            author: {
              select: {
                id: true,
                username: true,
                name: true,
                avatar: true,
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!post || !post.published) {
      return NextResponse.json(
        { error: '게시글을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    return NextResponse.json(post)

  } catch (error) {
    console.error('Get post error:', error)
    return NextResponse.json(
      { error: '게시글 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// Update post
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify authentication
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const payload = await verifyJWT(token)
    if (!payload || typeof payload.userId !== 'string') {
      return NextResponse.json(
        { error: '유효하지 않은 토큰입니다.' },
        { status: 401 }
      )
    }

    // Check if post exists and user has permission
    const existingPost = await prisma.post.findUnique({
      where: { id: params.id },
      select: { authorId: true }
    })

    if (!existingPost) {
      return NextResponse.json(
        { error: '게시글을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check if user can edit this post
    if (existingPost.authorId !== payload.userId) {
      const currentUser = await prisma.user.findUnique({
        where: { id: payload.userId }
      })
      
      if (!currentUser || currentUser.role !== 'ADMIN') {
        return NextResponse.json(
          { error: '권한이 없습니다.' },
          { status: 403 }
        )
      }
    }

    const body = await request.json()
    const validatedData = updatePostSchema.parse(body)

    const updatedPost = await prisma.post.update({
      where: { id: params.id },
      data: validatedData,
      select: {
        id: true,
        title: true,
        content: true,
        published: true,
        updatedAt: true,
        author: {
          select: {
            id: true,
            username: true,
            name: true,
          }
        }
      }
    })

    return NextResponse.json({
      message: '게시글이 수정되었습니다.',
      post: updatedPost
    })

  } catch (error: any) {
    console.error('Update post error:', error)
    
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: '입력 데이터가 유효하지 않습니다.', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: '게시글 수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// Delete post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify authentication
    const token = request.cookies.get('auth-token')?.value
    if (!token) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      )
    }

    const payload = await verifyJWT(token)
    if (!payload || typeof payload.userId !== 'string') {
      return NextResponse.json(
        { error: '유효하지 않은 토큰입니다.' },
        { status: 401 }
      )
    }

    // Check if post exists and user has permission
    const existingPost = await prisma.post.findUnique({
      where: { id: params.id },
      select: { authorId: true }
    })

    if (!existingPost) {
      return NextResponse.json(
        { error: '게시글을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    // Check if user can delete this post
    if (existingPost.authorId !== payload.userId) {
      const currentUser = await prisma.user.findUnique({
        where: { id: payload.userId }
      })
      
      if (!currentUser || currentUser.role !== 'ADMIN') {
        return NextResponse.json(
          { error: '권한이 없습니다.' },
          { status: 403 }
        )
      }
    }

    // Delete post and related comments
    await prisma.post.delete({
      where: { id: params.id }
    })

    return NextResponse.json({
      message: '게시글이 삭제되었습니다.'
    })

  } catch (error) {
    console.error('Delete post error:', error)
    return NextResponse.json(
      { error: '게시글 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}