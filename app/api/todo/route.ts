import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Todo一覧取得
export async function GET() {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: {
        date: "desc",
      },
    });

    return NextResponse.json(todos, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Todoの取得に失敗しました。" },
      { status: 500 }
    );
  }
}


// Todo追加
export async function POST(request: Request) {
    try {
      const { title } = await request.json();
  
      const todo = await prisma.todo.create({
        data: {
          title,
        },
      });
  
      return NextResponse.json(todo, { status: 201 });
    } catch (error) {
      console.error(error);
  
      return NextResponse.json(
        { message: "Todoの作成に失敗しました。" },
        { status: 500 }
      );
    }
  }