import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Skull } from "lucide-react";
import { NODES } from "@/lib/tree-data";
import { AREAS } from "@/lib/areas";
import { MISSION_CONTENT, QUIZZES } from "@/lib/content";
import { MissionQuizGate } from "@/components/mission-gate";
import { MissionReader } from "@/components/mission-reader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const dynamicParams = false; // alamat lain menjawab 404
export const generateStaticParams = () => NODES.map((n) => ({ slug: n.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: NODES.find((n) => n.slug === slug)?.title };
}

export default async function MissionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const node = NODES.find((n) => n.slug === slug);
  if (!node) notFound(); // only truly unknown slugs 404

  const area = AREAS.find((a) => a.id === node.areaId)!;
  const loader = MISSION_CONTENT[slug];
  const Content = loader ? (await loader()).default : null;
  const quizLoader = QUIZZES[slug];
  const quiz = quizLoader ? (await quizLoader()).default : null;

  // The materi block (book Card / boss intro / placeholder).
  const materi = Content ? (
    <Card className="border-2 border-black shadow-[4px_4px_0_0_#000]">
      <CardContent className="prose-mission pt-6">
        <Content />
      </CardContent>
    </Card>
  ) : node.type === "boss" ? (
    <Card className="border-4 border-black bg-[#b91c1c] text-white shadow-[6px_6px_0_0_#000]">
      <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
        <Skull className="size-12" />
        <p className="font-head text-2xl font-bold uppercase">Boss: {area.name}</p>
        <p className="max-w-md text-sm opacity-90">
          Ini ujian akhir {area.name}. Jawab benar minimal 70% untuk mengalahkan boss dan membuka
          area berikutnya. Tidak ada materi — andalkan semua yang sudah kamu pelajari.
        </p>
      </CardContent>
    </Card>
  ) : (
    <Card className="border-2 border-black shadow-[4px_4px_0_0_#000]">
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">
          Materi untuk misi ini belum tersedia. Nanti kontennya muncul di sini.
        </p>
      </CardContent>
    </Card>
  );

  const quizEl = quiz ? (
    <MissionQuizGate quiz={quiz} nodeId={slug} isBoss={node.type === "boss"} />
  ) : null;

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">
            {area.name} · Misi {node.label}
          </p>
          <h1 className="font-head text-2xl font-bold">{node.title}</h1>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" size="sm">
            Kembali ke Peta
          </Button>
        </Link>
      </div>

      {/* Materi always readable; the quiz element gates itself when the mission is locked. */}
      <MissionReader quiz={quizEl}>{materi}</MissionReader>
    </div>
  );
}
