import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VocabularyTest } from "@/components/vocabulary/VocabularyTest";
import {
  a2VocabularyBatches,
  getA2VocabularyBatch,
} from "@/lib/vocabulary/a2-batches";

interface A2VocabularyBatchPageProps {
  params: Promise<{ batch: string }>;
}

export function generateStaticParams() {
  return a2VocabularyBatches.map((batch) => ({ batch: String(batch.id) }));
}

export async function generateMetadata({
  params,
}: A2VocabularyBatchPageProps): Promise<Metadata> {
  const { batch } = await params;
  const current = getA2VocabularyBatch(Number(batch));
  return current
    ? { title: `A2 Vocabulary Test: Batch ${current.id}` }
    : {};
}

export default async function A2VocabularyBatchPage({
  params,
}: A2VocabularyBatchPageProps) {
  const { batch } = await params;
  const current = getA2VocabularyBatch(Number(batch));
  if (!current) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link href="/" className="hover:text-amber-700">
          Course
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href="/vocabulary/a2" className="hover:text-amber-700">
          A2 Vocabulary test
        </Link>
        <span aria-hidden="true"> / </span>
        <span>Batch {current.id}</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-stone-900">
        A2 Vocabulary Test
      </h1>
      <p className="mt-1 text-stone-600">
        Batch {current.id} · {current.range}
      </p>
      <div className="mt-5">
        <VocabularyTest
          batch={current}
          totalBatches={a2VocabularyBatches.length}
          basePath="/vocabulary/a2"
        />
      </div>
    </div>
  );
}
