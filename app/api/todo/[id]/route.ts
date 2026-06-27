import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.todo.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json(
      { message: "Todoを削除しました。" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Todoの削除に失敗しました。" },
      { status: 500 }
    );
  }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
  ) {
    try {
      const { id } = await params;
  
      const { title, done } = await request.json();
  
      const todo = await prisma.todo.update({
        where: {
          id: Number(id),
        },
        data: {
          title,
          done,
        },
      });
  
      return NextResponse.json(todo, { status: 200 });
  
    } catch (error) {
      console.error(error);
  
      return NextResponse.json(
        { message: "Todoの更新に失敗しました。" },
        { status: 500 }
      );
    }
  }