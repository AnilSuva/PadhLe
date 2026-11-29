import React, { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { SubjectLayout } from './layouts/SubjectLayout';
import { LoadingFallback } from '../components/ui/LoadingFallback';
import { NotFoundState } from '../components/ui/NotFoundState';

const SubjectHubPage = lazy(() =>
  import('../features/hub/SubjectHubPage').then((m) => ({ default: m.SubjectHubPage }))
);
const SubjectDashboardPage = lazy(() =>
  import('../features/dashboard/SubjectDashboardPage').then((m) => ({
    default: m.SubjectDashboardPage,
  }))
);
const ChaptersPage = lazy(() =>
  import('../features/chapters/ChaptersPage').then((m) => ({ default: m.ChaptersPage }))
);
const TopicStudyPage = lazy(() =>
  import('../features/topics/TopicStudyPage').then((m) => ({ default: m.TopicStudyPage }))
);
const AllQuestionsPage = lazy(() =>
  import('../features/questions/AllQuestionsPage').then((m) => ({ default: m.AllQuestionsPage }))
);
const RepeatedPage = lazy(() =>
  import('../features/repeated-questions/RepeatedPage').then((m) => ({ default: m.RepeatedPage }))
);
const RevisionPage = lazy(() =>
  import('../features/revision/RevisionPage').then((m) => ({ default: m.RevisionPage }))
);

function withSuspense(node: React.ReactNode, label?: string) {
  return <Suspense fallback={<LoadingFallback label={label} />}>{node}</Suspense>;
}

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: withSuspense(<SubjectHubPage />, 'Loading GTU subjects...'),
      },
      {
        path: '*',
        element: (
          <NotFoundState
            title="Page Not Found"
            description="The page you requested does not exist on the GTU Study Hub."
            backTo="/"
            backLabel="Return to Subject Selection"
          />
        ),
      },
    ],
  },
  {
    path: '/subjects/:subjectId',
    element: <SubjectLayout />,
    children: [
      {
        index: true,
        element: withSuspense(<SubjectDashboardPage />),
      },
      {
        path: 'chapters',
        element: withSuspense(<ChaptersPage />),
      },
      {
        path: 'chapters/:chapterId',
        element: withSuspense(<ChaptersPage />),
      },
      {
        path: 'topics/:topicId',
        element: withSuspense(<TopicStudyPage />),
      },
      {
        path: 'questions',
        element: withSuspense(<AllQuestionsPage />),
      },
      {
        path: 'repeated',
        element: withSuspense(<RepeatedPage />),
      },
      {
        path: 'revision',
        element: withSuspense(<RevisionPage />),
      },
      {
        path: '*',
        element: (
          <NotFoundState
            title="Section Not Found"
            description="This subject section does not exist. Return to the subject dashboard or all GTU subjects."
            backTo="/"
            backLabel="All GTU Subjects"
          />
        ),
      },
    ],
  },
]);
