import { Provider } from "@nestjs/common";
import { EMBEDDINGS } from "../ingestion/embeddings.provider.js";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";

/**
 * 向量存储（Vector Store）的 NestJS 依赖注入令牌。
 *
 * 作用：用字符串令牌把 `MemoryVectorStore` 实例注册到 Nest 容器中，
 * 消费方（知识入库服务、检索服务、Agent 的 retriever）通过 `@Inject(VECTOR_STORE)` 获取，
 * 无需关心底层用的是内存向量库还是 Qdrant / Pinecone 等生产级实现。
 */
export const VECTOR_STORE = "VECTOR_STORE";

/**
 * 向量存储 Provider 工厂。
 *
 * 职责：基于全局共享的 Embeddings 实例创建一个 `MemoryVectorStore`。
 * 注意这里注入的是 `EMBEDDINGS` 令牌而非新建实例，目的是保证：
 * - 写入文档时的向量化 和 检索查询时的向量化 使用同一个模型（向量空间必须一致，否则相似度无意义）；
 * - 整个应用内只有一份向量库实例，知识入库后其他模块能立刻检索到（单例）。
 *
 * `useFactory` 执行时机：Nest 启动时先解析 `inject` 中的依赖（即 `embeddingsProvider` 创建的
 * `OpenAIEmbeddings`），再把它传给工厂函数，最终以 `VECTOR_STORE` 为 key 缓存该实例。
 *
 * 局限：`MemoryVectorStore` 数据保存在进程内存中，重启即丢失、多实例间不共享，
 * 适合学习/开发阶段；生产环境可替换为 `@langchain/qdrant`、`@langchain/pinecone`、
 * pgvector 或 MongoDB Atlas Vector Search，只需改这个 Provider 的实现，上层代码不变。
 */
export const vectorStoreProvider: Provider = {
  provide: VECTOR_STORE,
  // 注入 EMBEDDINGS 令牌对应的向量模型实例（由 embeddingsProvider 提供）
  inject: [EMBEDDINGS],
  // 用注入的 embeddings 构造内存向量库单例
  useFactory: (embeddings) => new MemoryVectorStore(embeddings),
};
