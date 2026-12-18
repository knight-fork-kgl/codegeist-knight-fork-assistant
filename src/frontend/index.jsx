import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Box,
  Heading,
  Inline,
  Stack,
  Text,
  ProgressBar,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    invoke('getIssueSummary')
      .then(setData)
      .catch((e) => setError(String(e)));
  }, []);

  if (error) {
    return (
      <Stack space="space.100">
        <Heading as="h3">Knight Fork Assistant</Heading>
        <Text>Could not load this issue: {error}</Text>
      </Stack>
    );
  }
  if (!data) {
    return <Text>Loading issue summary...</Text>;
  }

  const pct = data.readiness.total
    ? data.readiness.done / data.readiness.total
    : 0;

  return (
    <Stack space="space.200">
      <Heading as="h3">
        {data.key}: {data.summary}
      </Heading>
      <Inline space="space.200">
        <Text>Status: {data.status}</Text>
        <Text>Priority: {data.priority}</Text>
      </Inline>
      <Inline space="space.200">
        <Text>Assignee: {data.assignee}</Text>
        <Text>Reporter: {data.reporter}</Text>
      </Inline>
      <Inline space="space.200">
        <Text>Due: {data.dueDate || 'not set'}</Text>
        <Text>Comments: {data.commentCount}</Text>
      </Inline>
      <Box>
        <Text>
          Readiness: {data.readiness.done}/{data.readiness.total} checks passed
        </Text>
        <ProgressBar value={pct} />
      </Box>
      <Stack space="space.050">
        {data.checklist.map((item) => (
          <Text key={item.label}>
            {item.done ? '[Ready] ' : '[Missing] '}
            {item.label}
          </Text>
        ))}
      </Stack>
      <Text>
        Knight Fork Assistant checks the basics so work can start without a
        round of clarification comments.
      </Text>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
