import { Inject, Injectable } from "@nestjs/common";
import type { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { VECTOR_STORE } from "../vector-store/vector-store.provider.js";
import { ChunkingService } from "./chunking.service.js";
import { DirectoryLoader } from "./loaders/directory.loader.js";

/**
 * 文档摄入的编排服务（摄入管道入口）。
 *
 * 职责：把「加载 → 切分 → 向量化入库」三个步骤串起来，对外只暴露一个方法：
 * ingestDirectory(dir)，返回本次摄入的文档数和切分后的 chunk 数。
 *
 * 它本身不实现任何具体逻辑，每一步都委托给专门的依赖：
 * - `DirectoryLoader`：读取目录下的 md/txt 文件，生成带 `metadata.source` 的 Document；
 * - `ChunkingService`：按 CHUNK_SIZE / CHUNK_OVERLAP 把文档切成小块（chunk）；
 * - `MemoryVectorStore`：接收 chunk 并完成向量化 + 内存存储（后续检索直接查它）。
 *
 * 依赖注入说明：
 * - 前两个参数的类型是具体类，Nest 根据构造函数参数类型自动解析对应 provider；
 * - `VECTOR_STORE` 是字符串令牌而非类，无法从类型推断，所以必须用 `@Inject(VECTOR_STORE)` 显式指定；
 * - `MemoryVectorStore` 用 `import type` 引入：这里只需要它的类型做标注，运行时实例由容器注入。
 */
@Injectable()
export class IngestionService {
  /**
   * @param directoryLoader 目录加载器：把磁盘上的文档读成 LangChain `Document[]`
   * @param chunking 切分服务：把长文档切为可向量化的 chunk
   * @param vectorStore 全局共享的内存向量库单例：入库后的 chunk 供后续检索复用
   */
  constructor(
    private readonly directoryLoader: DirectoryLoader,
    private readonly chunking: ChunkingService,
    @Inject(VECTOR_STORE) private readonly vectorStore: MemoryVectorStore,
  ) {}

  /**
   * 摄入指定目录下的所有支持文件（md / txt）。
   *
   * 流程：
   * 1. 加载：读取目录（含子目录）下的文件，每个文件对应一个 `Document`，`metadata.source` 为相对路径；
   * 2. 切分：按配置的 chunkSize / chunkOverlap 把文档切成 chunk；
   * 3. 入库：交给向量库做向量化并保存。`addDocuments` 内部会自动调用 Embeddings 模型，
   *    所以这里不需要手动 embed，也不能重复 embed。
   *
   * @param dir 要摄入的目录路径，通常是配置里的 `KB_DATA_DIR`（默认 `./knowledge`）
   * @returns 本次摄入的统计信息：`documents` 为源文件数，`chunks` 为切分后的 chunk 数
   */
  async ingestDirectory(dir: string) {
    const docs = await this.directoryLoader.load(dir);
    const chunks = await this.chunking.split(docs);
    // 目录为空或没有可切分内容时，直接返回，避免用空数组去调用向量模型
    if (chunks.length === 0) {
      return { documents: docs.length, chunks: 0 };
    }
    // addDocuments 内部会自动调用 embeddings 做向量化，无需手动 embed
    await this.vectorStore.addDocuments(chunks);
    return { documents: docs.length, chunks: chunks.length };
  }
}
