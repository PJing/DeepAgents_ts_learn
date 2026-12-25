import { Controller, Post } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { Env } from "../../config/env.schema.js";
import { IngestionService } from "../ingestion/ingestion.service.js";

@Controller("kb")
export class DocumentsController {
  constructor(
    private readonly ingestionService: IngestionService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  @Post("ingest")
  ingest() {
    return this.ingestionService.ingestDirectory(
      this.config.get("KB_DATA_DIR", { infer: true }),
    );
  }
}
