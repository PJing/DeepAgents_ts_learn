import type { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { OpenAIEmbeddings } from "@langchain/openai";
import type { Env } from "../../config/env.schema.js";

/**
 * 向量模型（Embeddings）的 NestJS 依赖注入令牌。
 *
 * 使用字符串令牌而非类的原因：
 * - `OpenAIEmbeddings` 是 LangChain 提供的类，我们只需要它的实例，不需要由 Nest 管理其生命周期；
 * - 通过该令牌注入，消费方（如知识入库服务、向量检索服务）无需关心具体实现，
 *   后续切换为其他 Embeddings 实现时只需替换 Provider 工厂。
 */
export const EMBEDDINGS = "EMBEDDINGS";

/**
 * 全局 Embeddings Provider 工厂。
 *
 * 职责：根据环境变量创建一个指向 OpenAI 兼容接口的 `OpenAIEmbeddings` 实例，
 * 供知识库入库（文档向量化）与检索（查询向量化）共用，保证写入与查询使用同一模型，
 * 否则向量空间不一致会导致检索结果无意义。
 *
 * 依赖注入说明：
 * - `inject: [ConfigService]`：从 Nest 配置服务读取已通过 Zod 校验的环境变量；
 * - `useFactory` 中 `config.get(key, { infer: true })` 表示按 `Env` 类型推断返回值类型，
 *   等价于强类型读取，避免 `undefined` 或类型漂移。
 *
 * 环境变量来源与含义（见 `src/config/env.schema.ts`）：
 * - `EMBEDDING_MODEL`：向量模型名称，默认 `qwen3-vl-embedding`；
 * - `OPENAI_API_KEY`：调用向量接口的密钥；
 * - `EMBEDDING_BASE_URL`：可选，向量接口的基础地址，用于接入 OpenAI 兼容的第三方服务
 *   （如通义千问 DashScope）；为空字符串时转为 `undefined`，让 SDK 回退到默认的 OpenAI 官方地址。
 */
export const embeddingsProvider: Provider = {
  provide: EMBEDDINGS,
  inject: [ConfigService],
  useFactory: (config: ConfigService<Env, true>) =>
    new OpenAIEmbeddings({
      // 指定使用的向量模型名称
      model: config.get("EMBEDDING_MODEL", { infer: true }),
      // 网关限制单次请求最多 20 条输入，小于默认的 512，避免 batch size 报错
      batchSize: 10,
      // 向量服务鉴权密钥（与对话模型共用 OPENAI_API_KEY）
      apiKey: config.get("OPENAI_API_KEY", { infer: true }),
      configuration: {
        // 自定义接口地址；空值回退到默认地址，避免传入空字符串导致请求 URL 异常
        baseURL: config.get("EMBEDDING_BASE_URL", { infer: true }) || undefined,
      },
    }),
};
