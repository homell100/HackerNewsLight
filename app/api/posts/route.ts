import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createPostSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get("search");

  const posts = await prisma.post.findMany({
    where: search
      ? {
          title: {
            contains: search,
          },
        }
      : undefined,
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validation = createPostSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { title, url } = validation.data;

    // Live URL validation
    try {
      const response = await fetch(url, { method: "HEAD" });
      if (!response.ok) {
        return NextResponse.json(
          { error: "URL is not reachable" },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "URL is not reachable" },
        { status: 400 }
      );
    }

    const post = await prisma.post.create({
      data: {
        title,
        url,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}
