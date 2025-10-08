import React from "react";
import {
  DataTable,
  // Table,
  // TableBody,
  // TableCaption,
  // TableCell,
  // TableHead,
  // TableHeader,
  // TableRow,
} from "@/components/Table";
import { ColumnDef } from "@tanstack/react-table";

// Example 1: Community Table
type CommunityPost = {
  id: string;
  title: string;
  author: string;
  date: string;
  views: number;
  comments: number;
  likes: number;
};

const communityColumns: ColumnDef<CommunityPost>[] = [
  {
    accessorKey: "title",
    header: "제목",
    cell: ({ row }) => <div>{row.getValue("title")}</div>,
    size: 400,
  },
  {
    accessorKey: "author",
    header: "작성자",
    cell: ({ row }) => <div>{row.getValue("author")}</div>,
    size: 120,
  },
  {
    accessorKey: "date",
    header: "날짜",
    cell: ({ row }) => <div>{row.getValue("date")}</div>,
    size: 120,
  },
  {
    accessorKey: "views",
    header: "조회수",
    cell: ({ row }) => <div>{row.getValue("views")}</div>,
    size: 80,
  },
  {
    accessorKey: "comments",
    header: "댓글",
    cell: ({ row }) => <div>{row.getValue("comments")}</div>,
    size: 80,
  },
  {
    accessorKey: "likes",
    header: "좋아요",
    cell: ({ row }) => <div>{row.getValue("likes")}</div>,
    size: 80,
  },
];

const communityData: CommunityPost[] = [
  {
    id: "1",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "2",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "3",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "4",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "5",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
];

// Example 2: QnA Table
type QnaPost = {
  id: string;
  title: string;
  author: string;
  date: string;
  views: number;
  comments: number;
  likes: number;
};

const qnaColumns: ColumnDef<QnaPost>[] = [
  {
    accessorKey: "title",
    header: "제목",
    cell: ({ row }) => <div>{row.getValue("title")}</div>,
    size: 400,
  },
  {
    accessorKey: "author",
    header: "작성자",
    cell: ({ row }) => <div>{row.getValue("author")}</div>,
    size: 120,
  },
  {
    accessorKey: "date",
    header: "날짜",
    cell: ({ row }) => <div>{row.getValue("date")}</div>,
    size: 120,
  },
  {
    accessorKey: "views",
    header: "조회수",
    cell: ({ row }) => <div>{row.getValue("views")}</div>,
    size: 80,
  },
  {
    accessorKey: "comments",
    header: "댓글",
    cell: ({ row }) => <div>{row.getValue("comments")}</div>,
    size: 80,
  },
  {
    accessorKey: "likes",
    header: "좋아요",
    cell: ({ row }) => <div>{row.getValue("likes")}</div>,
    size: 80,
  },
];

const qnaData: QnaPost[] = [
  {
    id: "1",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "2",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "3",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "4",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "5",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
];

// Example 3: Notice Table
type NoticePost = {
  id: string;
  title: string;
  author: string;
  date: string;
  views: number;
  comments: number;
  likes: number;
};

const noticeColumns: ColumnDef<NoticePost>[] = [
  {
    accessorKey: "title",
    header: "제목",
    cell: ({ row }) => <div>{row.getValue("title")}</div>,
  },
  {
    accessorKey: "author",
    header: "작성자",
    cell: ({ row }) => <div>{row.getValue("author")}</div>,
  },
  {
    accessorKey: "date",
    header: "날짜",
    cell: ({ row }) => <div>{row.getValue("date")}</div>,
  },
  {
    accessorKey: "views",
    header: "조회수",
    cell: ({ row }) => <div>{row.getValue("views")}</div>,
  },
  {
    accessorKey: "comments",
    header: "댓글",
    cell: ({ row }) => <div>{row.getValue("comments")}</div>,
  },
  {
    accessorKey: "likes",
    header: "좋아요",
    cell: ({ row }) => <div>{row.getValue("likes")}</div>,
  },
];

const noticeData: NoticePost[] = [
  {
    id: "1",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "2",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "3",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "4",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
  {
    id: "5",
    title: "TEST서버에서만 BDC 결과가 표시되지 않습니다.",
    author: "닉네임",
    date: "2025.11.25",
    views: 10,
    comments: 10,
    likes: 10,
  },
];

export default function TablesExample() {
  return (
    <div className="space-y-10 p-6">
      <div>
        <h2 className="mb-4 text-xl font-bold">커뮤니티</h2>
        <DataTable columns={communityColumns} data={communityData} />
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold">Q&A</h2>
        <DataTable columns={qnaColumns} data={qnaData} />
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold">지식</h2>
        <DataTable columns={noticeColumns} data={noticeData} />
      </div>
    </div>
  );
}
