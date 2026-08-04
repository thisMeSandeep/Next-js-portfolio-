---
title: Agentic workflows need boring infrastructure
description: The interesting part of an agent is the prompt. The part that decides whether it ships is the queue, the idempotency key, and the audit log.
date: 2026-04-27
tags:
  - AI
  - Backend
  - Reliability
draft: false
---

An agent is a loop that calls tools until it decides it is finished. Written that way it sounds like a prompt engineering problem. Run one against a real system for a week and it turns out to be a distributed systems problem wearing a very convincing hat.

## The loop is a long-running job

A multi-step agent takes thirty seconds on a good run and four minutes on a bad one. That does not belong in a request handler. The moment a user closes the tab, refreshes, or a deploy rolls a pod, the work is gone and the partial side effects are not.

Put the loop behind a queue and give every run a durable record from the first token:

```ts
type AgentRun = {
  id: string;
  status: "queued" | "running" | "succeeded" | "failed" | "cancelled";
  steps: AgentStep[];
  input: unknown;
  startedAt: Date;
  finishedAt: Date | null;
};
```

The client polls or subscribes. The loop can be resumed, inspected, replayed, and cancelled. None of that is possible when the state lives in a closure inside an HTTP handler.

## Every tool call needs an idempotency key

Retries are not optional — models time out, rate limits happen, workers restart. Which means every tool your agent can reach will eventually be called twice with the same arguments.

For reads that is harmless. For `create_invoice` it is a support ticket.

```ts
async function callTool(run: AgentRun, step: AgentStep) {
  const key = `${run.id}:${step.index}`;
  const existing = await toolResults.get(key);
  if (existing) return existing;

  const result = await tools[step.name](step.args);
  await toolResults.set(key, result);
  return result;
}
```

Derive the key from run and step index, never from a timestamp or a random value. The point is that a retry produces the same key.

## Cap the loop in three dimensions

A model that cannot solve a task does not stop. It tries a different phrasing of the same failing call, forever, at roughly a cent per attempt.

- **Steps.** Hard ceiling, usually 10–15. Hitting it is a failure, logged as one.
- **Wall clock.** A run that has been going five minutes is not going to recover.
- **Spend.** Track tokens per run and abort past a threshold.

Whichever trips first ends the run. All three get recorded, because *which* limit fired tells you what actually went wrong.

> A repeated identical tool call with identical arguments is a loop, not a retry. Detect it and break, in the harness — not in the prompt. Instructions are a suggestion; the harness is a rule.

## Log the transcript, not a summary

When an agent does something surprising, you need the exact sequence: every message, tool call, argument, and result, in order, with timestamps. Not a summary written by the same model that made the mistake.

Store it structured, keep it queryable, and put it behind an internal viewer. Debugging an agent without the full transcript is debugging with the stack trace removed.

## Tools are an API surface

Each tool is an endpoint the model can call with arguments it invented. Everything you already do for a public API applies:

1. Validate arguments against a schema and reject early with an error the model can read.
2. Scope permissions to the user the run belongs to — never to the service account.
3. Rate limit per run, not just per tenant.
4. Return errors as data. `{ "error": "invoice_not_found", "invoice_id": "inv_92" }` is recoverable; a 500 that kills the worker is not.

The last one matters more than it looks. A model that receives a readable error will usually correct itself on the next step, which is exactly the behaviour you wanted from the loop in the first place.

## What is left over

Strip the novelty and an agent is a job runner with a nondeterministic planner. The planner gets the attention. The job runner decides whether any of it survives contact with production.
