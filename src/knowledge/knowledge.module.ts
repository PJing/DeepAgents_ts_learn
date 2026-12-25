import { Module } from "@nestjs/common";
import { DocumentsController } from "./documents/documents.controller.js";
import { ChunkingService } from "./ingestion/chunking.service.js";
import { embeddingsProvider } from "./ingestion/embeddings.provider.js";
import { IngestionService } from "./ingestion/ingestion.service.js";
import { DirectoryLoader } from "./ingestion/loaders/directory.loader.js";
import { vectorStoreProvider } from "./vector-store/vector-store.provider.js";

@Module({
  controllers: [DocumentsController],
  providers: [
    embeddingsProvider,
    vectorStoreProvider,
    ChunkingService,
    DirectoryLoader,
    IngestionService,
  ],
})
export class KnowledgeModule {}
