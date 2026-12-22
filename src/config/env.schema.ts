// Zod 环境变量契约
import { z } from 'zod';

export const envSchema = z.object({
  PORT: z.coerce.number().default(3000), // 端口号
  OPENAI_API_KEY: z.string().min(1), // OpenAI API 密钥
  OPENAI_BASE_URL: z.string().optional(), // OpenAI API 基础 URL
  OPENAI_MODEL: z.string().default('qwen3.8-flash'), // OpenAI 模型
  EMBEDDING_MODEL: z.string().default('qwen3-vl-embedding'), // 向量模型
  EMBEDDING_BASE_URL: z.string().optional(), // 向量模型 API 基础 URL
  KB_DATA_DIR: z.string().default('./knowledge'), // 知识库数据目录
  UPLOAD_DIR: z.string().default('./uploads'), // 上传目录
  CHUNK_SIZE: z.coerce.number().default(1000), // 分块大小
  CHUNK_OVERLAP: z.coerce.number().default(200), // 分块重叠大小
  RETRIEVAL_TOP_K: z.coerce.number().default(4), // 检索结果数量
  LANGSMITH_TRACING: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'), // 是否开启 LangSmith 观测
  LANGSMITH_API_KEY: z.string().optional(), // LangSmith API 密钥
});

export type Env = z.infer<typeof envSchema>;
