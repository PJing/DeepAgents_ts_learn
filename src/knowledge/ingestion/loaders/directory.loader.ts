import { Injectable } from "@nestjs/common";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { Document } from "@langchain/core/documents";

const SUPPORTED_EXTENSIONS = new Set([".md", ".txt"]);

@Injectable()
export class DirectoryLoader {
  async load(dir: string): Promise<Document[]> {
    const root = path.resolve(dir);
    const files = await this.collectFiles(root);
    const docs: Document[] = [];

    for (const file of files) {
      const content = await readFile(file, "utf8");
      // 相对路径统一成 posix 风格（a/b.md），后续作为引用来源更稳定
      const source = path.relative(root, file).split(path.sep).join("/");
      docs.push(new Document({ pageContent: content, metadata: { source } }));
    }

    return docs;
  }

  private async collectFiles(dir: string): Promise<string[]> {
    const entries = await readdir(dir, { withFileTypes: true });
    const files: string[] = [];

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue; // 跳过隐藏文件/目录
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        files.push(...(await this.collectFiles(fullPath)));
      } else if (
        entry.isFile() &&
        SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      ) {
        files.push(fullPath);
      }
    }

    return files.sort(); // 固定顺序，方便测试和断言
  }
}