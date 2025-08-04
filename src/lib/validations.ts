import { z } from 'zod'

// User validation schemas
export const signUpSchema = z.object({
  email: z.string().email('유효한 이메일을 입력해주세요'),
  username: z.string().min(3, '사용자명은 최소 3자 이상이어야 합니다').max(20, '사용자명은 최대 20자까지 가능합니다'),
  password: z.string().min(6, '비밀번호는 최소 6자 이상이어야 합니다'),
  name: z.string().min(1, '이름을 입력해주세요').max(50, '이름은 최대 50자까지 가능합니다'),
})

export const signInSchema = z.object({
  email: z.string().email('유효한 이메일을 입력해주세요'),
  password: z.string().min(1, '비밀번호를 입력해주세요'),
})

export const updateUserSchema = z.object({
  username: z.string().min(3, '사용자명은 최소 3자 이상이어야 합니다').max(20, '사용자명은 최대 20자까지 가능합니다').optional(),
  name: z.string().min(1, '이름을 입력해주세요').max(50, '이름은 최대 50자까지 가능합니다').optional(),
  bio: z.string().max(200, '소개는 최대 200자까지 가능합니다').optional(),
})

// Post validation schemas
export const createPostSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요').max(100, '제목은 최대 100자까지 가능합니다'),
  content: z.string().min(1, '내용을 입력해주세요'),
  published: z.boolean().default(true),
})

export const updatePostSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요').max(100, '제목은 최대 100자까지 가능합니다').optional(),
  content: z.string().min(1, '내용을 입력해주세요').optional(),
  published: z.boolean().optional(),
})

// Comment validation schema
export const createCommentSchema = z.object({
  content: z.string().min(1, '댓글 내용을 입력해주세요').max(500, '댓글은 최대 500자까지 가능합니다'),
})

export type SignUpInput = z.infer<typeof signUpSchema>
export type SignInInput = z.infer<typeof signInSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>
export type CreateCommentInput = z.infer<typeof createCommentSchema>