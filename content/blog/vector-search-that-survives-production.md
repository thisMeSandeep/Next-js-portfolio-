---
title: Vector search that survives production
description: Recall looks great in the notebook and collapses in week two. What actually breaks, and the four fixes that hold.
date: 2026-06-18
tags:
  - AI
  - Retrieval
  - Architecture
draft: false
---

Every semantic search demo works. You embed a few hundred documents, ask a question in plain English, and the right paragraph comes back. Then it ships, the corpus grows past a million chunks, and the same query returns three near-identical passages from the same document while the answer sits in a fourth nobody retrieved.

The gap between those two moments is almost never the model.

## Chunking is a retrieval decision, not a preprocessing step

Splitting on a fixed token count is the default in every tutorial and it is wrong for most real corpora. A 512-token window cuts tables in half, separates a heading from the paragraph it governs, and strips the one sentence that says which product version any of this applies to.

Split on structure first, then enforce a size ceiling:

```ts
type Chunk = {
  text: string;
  headingPath: string[]; // ["Billing", "Refunds", "Partial refunds"]
  sourceId: string;
};

function chunkDocument(doc: ParsedDoc, maxTokens = 700): Chunk[] {
  return doc.sections.flatMap((section) =>
    splitToBudget(section.body, maxTokens).map((text) => ({
      text: `${section.headingPath.join(" › ")}\n\n${text}`,
      headingPath: section.headingPath,
      sourceId: doc.id,
    })),
  );
}
```

Prefixing each chunk with its heading path costs a handful of tokens and buys back the context the split threw away. It is the single highest-leverage change in this list.

## Hybrid beats dense, consistently

Embeddings are weak at exactly the queries users type most: error codes, SKUs, function names, version numbers. `ERR_STREAM_CLOSED` has no interesting neighbourhood in vector space — it is a literal string, and BM25 finds it instantly.

Run both and fuse the rankings. Reciprocal rank fusion needs no tuning and no score normalisation:

```python
def rrf(rankings: list[list[str]], k: int = 60) -> list[str]:
    scores: dict[str, float] = {}
    for ranking in rankings:
        for position, doc_id in enumerate(ranking):
            scores[doc_id] = scores.get(doc_id, 0) + 1 / (k + position + 1)
    return sorted(scores, key=scores.get, reverse=True)
```

> The score from a dense retriever and the score from a lexical one are not on the same scale and never will be. Fuse the ranks, not the numbers.

## Retrieve wide, rerank narrow

Send the top 50 to a cross-encoder and keep 8. A bi-encoder compresses a document into one vector before it ever sees your query; a cross-encoder reads both together. It is slower per pair, which is why it goes second, over a candidate set that is already small.

This is also where near-duplicates die. Three chunks from the same changelog entry rank identically under embedding similarity; a reranker that sees the query pushes the one that actually answers it to the top.

## Measure recall, not vibes

Build a set of 50–100 real questions with known answer chunks. Not synthetic ones generated from the documents themselves — those leak phrasing and flatter your retriever.

| Metric | What it tells you | Watch for |
| --- | --- | --- |
| Recall@50 | Is the answer in the candidate set at all? | Below ~0.9, no reranker saves you |
| nDCG@8 | Is it near the top after reranking? | Rises while recall falls = overfitting the reranker |
| Duplicate rate | Wasted context window | Climbs as the corpus grows |

Recall@50 is the ceiling for everything downstream. When answer quality drops, check it first — the generation step is usually innocent.

## What this ends up looking like

1. Structure-aware chunks carrying their heading path.
2. Dense and lexical retrieval in parallel, fused by rank.
3. A cross-encoder reranking 50 down to 8.
4. A fixed evaluation set that runs in CI on every index change.

None of it is exotic. All of it is the difference between a demo and a feature people trust twice.
