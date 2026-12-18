import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

// Extract plain text from an Atlassian Document Format (ADF) node tree.
function adfToText(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  let text = node.text || '';
  if (Array.isArray(node.content)) {
    text += node.content.map(adfToText).join(' ');
  }
  return text;
}

function buildChecklist(fields) {
  const description = adfToText(fields.description).trim();
  return [
    {
      label: 'Summary is written',
      done: Boolean(fields.summary && fields.summary.trim().length > 0),
    },
    {
      label: 'Description explains the work (10+ characters)',
      done: description.length >= 10,
    },
    {
      label: 'Priority is set',
      done: Boolean(fields.priority && fields.priority.name),
    },
    {
      label: 'Assignee is set',
      done: Boolean(fields.assignee && fields.assignee.displayName),
    },
    {
      label: 'Due date is set',
      done: Boolean(fields.duedate),
    },
    {
      label: 'Labels are attached',
      done: Array.isArray(fields.labels) && fields.labels.length > 0,
    },
    {
      label: 'Has subtasks or linked issues',
      done:
        (Array.isArray(fields.subtasks) && fields.subtasks.length > 0) ||
        (Array.isArray(fields.issuelinks) && fields.issuelinks.length > 0),
    },
    {
      label: 'Discussion has started (comments)',
      done: Boolean(fields.comment && fields.comment.total > 0),
    },
  ];
}

resolver.define('getIssueSummary', async (req) => {
  const issueKey = req.context.extension.issue.key;
  const res = await api
    .asUser()
    .requestJira(
      route`/rest/api/3/issue/${issueKey}?fields=summary,description,status,priority,assignee,reporter,duedate,labels,subtasks,issuelinks,comment,created,updated`
    );
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Jira API error ${res.status}: ${body}`);
  }
  const issue = await res.json();
  const fields = issue.fields || {};
  const checklist = buildChecklist(fields);
  const doneCount = checklist.filter((c) => c.done).length;
  return {
    key: issue.key,
    summary: fields.summary || '',
    status: fields.status ? fields.status.name : 'Unknown',
    priority: fields.priority ? fields.priority.name : 'None',
    assignee: fields.assignee ? fields.assignee.displayName : 'Unassigned',
    reporter: fields.reporter ? fields.reporter.displayName : 'Unknown',
    dueDate: fields.duedate || null,
    commentCount: fields.comment ? fields.comment.total : 0,
    checklist,
    readiness: { done: doneCount, total: checklist.length },
  };
});

export const handler = resolver.getDefinitions();
