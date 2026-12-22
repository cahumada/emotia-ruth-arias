import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { testImages } from "@/features/test/test-images";

function readImageSize(filePath: string): { width: number; height: number } {
  const buffer = readFileSync(filePath);

  if (buffer.subarray(1, 4).toString("ascii") === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }

  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return {
      width: 1 + (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16)),
      height: 1 + (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16)),
    };
  }
  if (chunk === "VP8 ") {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }

  throw new Error(`Unsupported image format in ${filePath}`);
}

describe("testImages", () => {
  it("registers the brand logo and the couple image used by the test", () => {
    expect(testImages).toHaveProperty("brand");
    expect(testImages).toHaveProperty("couple");
  });

  it("points every image to an existing file with its real dimensions", () => {
    for (const [key, image] of Object.entries(testImages)) {
      const filePath = path.join(process.cwd(), "public", image.src);
      expect(existsSync(filePath), `${key} -> ${image.src}`).toBe(true);
      expect(readImageSize(filePath), key).toEqual({
        width: image.width,
        height: image.height,
      });
    }
  });
});
