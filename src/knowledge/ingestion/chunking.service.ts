import { Injectable } from "@nestjs/common";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { ConfigService } from "@nestjs/config";
import type { Env } from "../../config/env.schema.js";
import { Document } from "@langchain/core/documents";
@Injectable()
export class ChunkingService {
    private splitter: RecursiveCharacterTextSplitter;
    constructor(config: ConfigService<Env, true>) {
        this.splitter = new RecursiveCharacterTextSplitter({
            chunkSize: config.get('CHUNK_SIZE', { infer: true }),
            chunkOverlap: config.get('CHUNK_OVERLAP', { infer: true }),
        });
    }

    async split(docs: Document[]): Promise<Document[]> {
        return this.splitter.splitDocuments(docs);
    }
}
