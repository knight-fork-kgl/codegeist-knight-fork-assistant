# Privacy Policy — Knight Fork Assistant

Last updated: December 19, 2026

Knight Fork Assistant is a Jira app built with Atlassian Forge for the
Atlassian Codegeist 2026 hackathon. This page explains what data the app
does and does not handle.

## What the app accesses

When you open the Knight Fork Assistant panel on a Jira issue, the app
reads that issue's fields through the Jira REST API, using only the
`read:jira-work` permission. The fields read are: summary, description,
status, priority, assignee, reporter, due date, labels, subtask and
linked-issue counts, and comment count.

## What the app stores

**The app stores nothing.** It has no database, no Atlassian Forge
storage usage, and no external servers. Issue data is processed in
memory inside Atlassian's Forge runtime only to render the readiness
checklist, and it is discarded as soon as the panel response is sent.

## What the app sends elsewhere

Nothing. The app makes no network calls to any service outside the
Jira instance it is installed on, and it contains no analytics,
tracking, or advertising code.

## Personal data

The app does not collect, store, sell, or share personal data. The
assignee and reporter display names appear in the panel only because
they are part of the Jira issue being viewed by an authorized Jira
user, exactly as they appear in Jira itself.

## Contact

Questions about this policy: please open an issue at
https://github.com/knight-fork-kgl/codegeist-knight-fork-assistant/issues
