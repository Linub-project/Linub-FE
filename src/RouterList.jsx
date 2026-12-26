import AdminLayout from "@/layouts/adminLayout";
import AuthenticationLayout from "@/layouts/authenticationLayout";
import MainLayout from "@/layouts/mainLayout";
import AdminPage from "@/pages/admin";
import LoginPage from "@/pages/authentication/login";
import SignupPage from "@/pages/authentication/signup";
import CommunityListPage from "@/pages/community/list";
import CommunityPostPage from "@/pages/community/post";
import CommunityWritePage from "@/pages/community/write";
import DictionaryPage from "@/pages/dictionary";
import DictionaryComparePage from "@/pages/dictionaryCompare";
import ExamEntryPage from "@/pages/exam/entry";
import ExamFreePage from "@/pages/exam/free";
import ExamMockPage from "@/pages/exam/mock";
import ExamResultPage from "@/pages/exam/result";
import GuideContentPage from "@/pages/guide/content";
import GuidePage from "@/pages/guide/intro";
import HomePage from "@/pages/home";
import ItemPage from "@/pages/item";
import LabEntryPage from "@/pages/lab/entry";
import LabPracticePage from "@/pages/lab/practice";
import MyPage from "@/pages/my";
import ProblemRequestPage from "@/pages/problem/request";
import ProblemReviewPage from "@/pages/problem/review";
import SearchPage from "@/pages/search";
import StaticPage from "@/pages/static";
import SupportIntroPage from "@/pages/support/intro";
import SupportViewPage from "@/pages/support/view";
import SupportWritePage from "@/pages/support/write";
import TotalPage from "@/pages/total";
import WrongPage from "@/pages/wrong";
import { createBrowserRouter, Navigate } from "react-router-dom";

export const RouterList = () => [
  {
    element: <AuthenticationLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignupPage />,
      },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <HomePage />,
      },

      {
        path: "/dictionary/compare",
        element: <DictionaryComparePage />
      },
      {
        path: "/dictionary",
        element: <Navigate to="/dictionary/OVERVIEW" replace />,
      },
      {
        path: "/dictionary/:category",
        element: <DictionaryPage />,
      },
      {
        path: "/dictionary/item/:itemId",
        element: <ItemPage />,
      },

      {
        path: "/exam",
        element: <Navigate to="/exam/entry/:mode?" replace />
      },
      {
        path: "/exam/entry/:mode?",
        element: <ExamEntryPage />
      },
      {
        path: "/exam/free",
        element: <ExamFreePage />
      },
      {
        path: "/exam/mock/:sessionId",
        element: <ExamMockPage />
      },
      {
        path: "/exam/result/:examSessionId",
        element: <ExamResultPage />
      },

      {
        path: "/lab",
        element: <Navigate to="/lab/entry" replace />
      },
      {
        path: "/lab/entry",
        element: <LabEntryPage />
      },
      {
        path: "/lab/practice",
        element: <LabPracticePage />
      },

      {
        path: "/problem/review",
        element: <ProblemReviewPage />
      },
      {
        path: "/problem/request",
        element: <Navigate to="/problem/request/intro" />
      },
      {
        path: "/problem/request/:page",
        element: <ProblemRequestPage />
      },

      {
        path: "/mypage",
        element: <Navigate to="/mypage/intro" replace />
      },
      {
        path: "/mypage/:menu/:id?",
        element: <MyPage />
      },

      {
        path: "/community",
        element: <CommunityListPage />,
      },
      {
        path: "/community/post/:id",
        element: <CommunityPostPage />
      },
      {
        path: "/community/write",
        element: <CommunityWritePage />
      },

      {
        path: "/search",
        element: <SearchPage />
      },

      {
        path: "/guide",
        element: <GuidePage />
      },
      {
        path: "/guide/:category",
        element: <GuideContentPage />
      },

      {
        path: "/total/:category?",
        element: <TotalPage />
      },

      {
        path: "/support",
        element: <SupportIntroPage />
      },
      {
        path: "/support/write",
        element: <SupportWritePage />
      },
      {
        path: "/support/view",
        element: <SupportViewPage />
      },

      {
        path: "/:category",
        element: <StaticPage />
      },

      {
        path: "*",
        element: <WrongPage />
      },
    ]
  },
  {
    element: <AdminLayout />,
    children: [
      {
        path: "/admin",
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: "/admin/:category",
        element: <AdminPage />
      },
      {
          path: "/admin/:category/:action",
          element: <AdminPage />
      },
    ]
  },
];

export const RouterObject = createBrowserRouter(RouterList());