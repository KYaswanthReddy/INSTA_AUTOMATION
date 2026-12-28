import { config } from "../config/env.js";
import { AccountRateLimiter } from "../services/rateLimiter.js";

const rateLimiter = new AccountRateLimiter(config.dmMaxPerMinute);

const DEFAULT_WORKFLOWS = [
  {
    id: "wf_guide",
    accountId: "acct_demo",
    name: "Growth Playbook Funnel",
    keyword: "GUIDE",
    dmReply: "Hey! Here is the free Instagram Growth Playbook: insta-auto.app/guide",
    isActive: true,
  },
  {
    id: "wf_template",
    accountId: "acct_demo",
    name: "Reels Content Calendar",
    keyword: "TEMPLATE",
    dmReply: "Just sent over our 30-day Reels Notion content calendar: insta-auto.app/template",
    isActive: true,
  },
];

const waitlistSubmissions = [];

/**
 * Match a comment against active workflow keywords for an account.
 * @param {{ accountId?: string, commenterHandle: string, commentText: string }} payload
 */
export function evaluateCommentTrigger(payload) {
  const accountId = payload.accountId || "acct_demo";
  const text = (payload.commentText || "").trim();
  const handle = (payload.commenterHandle || "@follower").trim();

  if (!text) {
    return { status: 400, body: { error: "commentText is required" } };
  }

  const matched = DEFAULT_WORKFLOWS.find(
    (wf) =>
      wf.accountId === accountId &&
      wf.isActive &&
      text.toLowerCase().includes(wf.keyword.toLowerCase())
  );

  if (!matched) {
    return {
      status: 200,
      body: {
        matched: false,
        reason: "No active workflow keyword matched",
        commenterHandle: handle,
      },
    };
  }

  const quota = rateLimiter.consume(accountId);
  if (!quota.allowed) {
    return {
      status: 429,
      body: {
        matched: true,
        dispatched: false,
        workflowId: matched.id,
        retryAfterMs: quota.retryAfterMs,
        error: "Rate-limit guardrail active; message queued",
      },
    };
  }

  return {
    status: 200,
    body: {
      matched: true,
      dispatched: true,
      workflowId: matched.id,
      keyword: matched.keyword,
      recipient: handle,
      dmReply: matched.dmReply,
      remainingQuota: quota.remaining,
    },
  };
}

/**
 * Return configured automation workflows.
 */
export function listWorkflows() {
  return { status: 200, body: { workflows: DEFAULT_WORKFLOWS } };
}

/**
 * Validate and store an early-access waitlist request.
 * @param {{ handle?: string, email?: string, plan?: string }} payload
 */
export function registerWaitlist(payload) {
  const handle = (payload.handle || "").trim();
  const email = (payload.email || "").trim();
  const plan = (payload.plan || "Creator Pro").trim();

  if (!handle || handle.length < 2) {
    return { status: 400, body: { error: "Valid Instagram handle is required" } };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 400, body: { error: "Valid email address is required" } };
  }

  const normalizedHandle = handle.startsWith("@") ? handle : `@${handle}`;
  const entry = {
    id: `wl_${waitlistSubmissions.length + 1}`,
    handle: normalizedHandle,
    email,
    plan,
    createdAt: new Date().toISOString(),
  };
  waitlistSubmissions.push(entry);

  return { status: 201, body: { queued: true, entry } };
}
