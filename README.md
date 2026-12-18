# Knight Fork Assistant

A Jira Cloud app built on **Atlassian Forge** that turns any issue into a
ready-to-work checklist and a one-glance summary, right inside the issue view.

## What it does

Open any Jira issue and the **Knight Fork Assistant** panel shows:

- Key facts at a glance: status, priority, assignee, reporter, due date,
  comment count.
- A **readiness checklist** computed from the issue itself: summary written,
  description present, priority set, assignee set, due date set, labels
  attached, subtasks or linked issues present, discussion started.
- A readiness score (e.g. 6/8) with a progress bar, so a team can see in one
  second whether an issue is ready to pick up or still missing basics.

The checklist is computed by a Forge resolver function that calls the Jira
REST API (`GET /rest/api/3/issue/{key}`) with the `read:jira-work` scope.
No external services, no stored data, no third-party APIs.

## Tech

- Atlassian Forge (UI Kit frontend + Node.js resolver function)
- `@forge/react`, `@forge/bridge`, `@forge/api`, `@forge/resolver`
- Jira REST API v3

## Run it (development)

```bash
npm install -g @forge/cli
forge login
cd app
npm install
forge register   # first time only: assigns the real app id
forge deploy
forge install --site <your-site>.atlassian.net --product jira --environment development
forge tunnel     # optional, for live development
```

Then open any issue on the site and look for the "Knight Fork Assistant"
panel.

## Testing instructions for judges

1. Install the app from the installation link provided in the submission.
2. Open any Jira issue on your site.
3. Open the **Knight Fork Assistant** panel on the issue.
4. Try two issues: one fully filled in (description, assignee, priority,
   due date, labels) and one freshly created empty issue. The readiness
   score and checklist update to match each issue's contents.
