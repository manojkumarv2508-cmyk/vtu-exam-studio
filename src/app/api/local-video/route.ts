import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

function findLocalPassingPackageVideo(subjectCode?: string | null): string | null {
  const code = (subjectCode || "BAI701").toUpperCase();

  if (code === "BAD703") {
    const candidateDirs = [
      path.resolve(process.cwd(), "..", "BAD703", "MUST-COMPLETE"),
      path.join(process.cwd(), "BAD703", "MUST-COMPLETE"),
      path.resolve(process.cwd(), "..", "BAD703"),
    ];
    for (const dir of candidateDirs) {
      try {
        const files = fs.readdirSync(/*turbopackIgnore: true*/ dir);
        const match =
          files.find((f) => f.endsWith(".mp4") && f.includes("BAD703")) ||
          files.find((f) => f.endsWith(".mp4"));
        if (match) {
          return path.join(/*turbopackIgnore: true*/ dir, match);
        }
      } catch {
        // Directory unreadable; try next
      }
    }
    return null;
  }

  if (code === "BAI702") {
    const candidateDirs = [
      path.resolve(process.cwd(), "..", "bai702"),
      path.join(process.cwd(), "bai702"),
    ];
    for (const dir of candidateDirs) {
      try {
        const files = fs.readdirSync(/*turbopackIgnore: true*/ dir);
        const match =
          files.find((f) => f.endsWith(".mp4") && f.includes("ML 2")) ||
          files.find((f) => f.endsWith(".mp4"));
        if (match) {
          return path.join(/*turbopackIgnore: true*/ dir, match);
        }
      } catch {
        // Directory unreadable; try next
      }
    }
    return null;
  }

  const candidateDirs = [
    path.resolve(process.cwd(), ".."),
    process.cwd(),
  ];

  for (const dir of candidateDirs) {
    try {
      const files = fs.readdirSync(/*turbopackIgnore: true*/ dir);
      const match =
        files.find((f) => f.endsWith(".mp4") && f.includes("Afnan Marquee")) ||
        files.find((f) => f.endsWith(".mp4") && f.includes("PASSING PACKAGE"));
      if (match) {
        return path.join(/*turbopackIgnore: true*/ dir, match);
      }
    } catch {
      // Directory unreadable; try next
    }
  }
  return null;
}

function nodeStreamToWeb(nodeStream: fs.ReadStream): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    start(controller) {
      nodeStream.on("data", (chunk) => {
        try {
          const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
          controller.enqueue(new Uint8Array(buf));
        } catch {
          nodeStream.destroy();
        }
      });
      nodeStream.on("end", () => {
        try {
          controller.close();
        } catch {
          // Ignore already closed
        }
      });
      nodeStream.on("error", (err) => {
        try {
          controller.error(err);
        } catch {
          // Ignore already errored
        }
      });
    },
    cancel() {
      nodeStream.destroy();
    },
  });
}

export async function HEAD(req: NextRequest) {
  const subject = req.nextUrl.searchParams.get("subject");
  const filePath = findLocalPassingPackageVideo(subject);
  if (!filePath) {
    return new NextResponse(null, { status: 404 });
  }
  const stat = fs.statSync(/*turbopackIgnore: true*/ filePath);
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Content-Type": "video/mp4",
      "Content-Length": String(stat.size),
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(req: NextRequest) {
  const subject = req.nextUrl.searchParams.get("subject");
  const filePath = findLocalPassingPackageVideo(subject);
  if (!filePath) {
    return NextResponse.json({ error: "Local video file not found" }, { status: 404 });
  }

  const stat = fs.statSync(/*turbopackIgnore: true*/ filePath);
  const fileSize = stat.size;
  const range = req.headers.get("range");

  if (range) {
    const match = /bytes=(\d*)-(\d*)/.exec(range);
    const start = match?.[1] ? parseInt(match[1], 10) : 0;
    const requestedEnd = match?.[2] ? parseInt(match[2], 10) : fileSize - 1;
    const end = Math.min(requestedEnd, fileSize - 1);

    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= fileSize) {
      return new NextResponse(null, {
        status: 416,
        headers: {
          "Content-Range": `bytes */${fileSize}`,
        },
      });
    }

    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(/*turbopackIgnore: true*/ filePath, { start, end });

    return new NextResponse(nodeStreamToWeb(stream), {
      status: 206,
      headers: {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": String(chunkSize),
        "Content-Type": "video/mp4",
        "Cache-Control": "no-store",
      },
    });
  }

  const stream = fs.createReadStream(/*turbopackIgnore: true*/ filePath);
  return new NextResponse(nodeStreamToWeb(stream), {
    status: 200,
    headers: {
      "Content-Length": String(fileSize),
      "Accept-Ranges": "bytes",
      "Content-Type": "video/mp4",
      "Cache-Control": "no-store",
    },
  });
}
