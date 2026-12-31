export const FAQ_LIST = [
    // 서비스 시작하기
    {
        id: "GETTING_STARTED_INTRODUCTION",
        category: "GETTING_STARTED",
        question: "Linub는 어떤 서비스인가요?",
        description: "Linub는 리눅스 개념과 명령어, 시스템 파일 학습부터 문제풀이, 오답 복습, 실습까지 지원하는 리눅스 학습 플랫폼입니다. 웹 기반 Linux Lab을 통해 별도의 리눅스 환경을 구축하지 않고도 직접 명령어를 실행하며 학습할 수 있습니다.",
        link: [
            { label: "Linub 소개", path: "/guide/INTRODUCTION" }
        ]
    },
    {
        id: "GETTING_STARTED_ROADMAP",
        category: "GETTING_STARTED",
        question: "리눅스를 처음 배우는데 무엇부터 시작해야 하나요?",
        description: "먼저 리눅스의 기본 개념과 파일·디렉터리 구조를 학습하는 것을 추천합니다. 이후 기본 명령어를 익히고 Linux Lab에서 직접 실습하며 사용법을 이해해보세요. 자유 모드에서 관련 문제를 풀며 이해도를 점검하는 것도 좋습니다.",
        link: [
            { label: "학습 로드맵", path: "/guide/ROADMAP" },
            { label: "사전 바로가기", path: "/dictionary" },
            { label: "Linux Lab", path: "/lab/entry" }
        ]
    },
    {
        id: "GETTING_STARTED_STUDY_METHOD",
        category: "GETTING_STARTED",
        question: "Linub를 효과적으로 활용하려면 어떻게 해야 하나요?",
        description: "사전에서 개념과 명령어를 학습하고, Linux Lab에서 직접 실습한 뒤 시험을 통해 이해도를 확인하는 방식을 추천합니다. 사전 비교, 개인 메모, 학습 기록 및 오답 복습 기능을 함께 활용하면 학습 내용을 체계적으로 관리할 수 있습니다.",
        link: [
            { label: "학습 방법", path: "/guide/STUDY_METHOD" },
            { label: "시험 바로가기", path: "/exam" }
        ]
    },
    {
        id: "GETTING_STARTED_SEARCH",
        category: "GETTING_STARTED",
        question: "원하는 콘텐츠를 어떻게 검색하나요?",
        description: "화면 상단의 검색창에 검색어를 입력하면 사전과 커뮤니티 게시글을 검색할 수 있습니다. 통합 검색 결과에서는 콘텐츠 유형별 검색 결과를 확인하고, 각 유형의 전체 검색 결과를 별도로 살펴볼 수 있습니다.",
        link: []
    },

    // 사전
    {
        id: "DICTIONARY_TYPE",
        category: "DICTIONARY",
        question: "개념 사전, 명령어 사전, 파일 사전은 무엇이 다른가요?",
        description: "개념 사전은 리눅스의 원리와 주요 개념을 설명하며, 명령어 사전은 명령어의 문법, 옵션, 인자 및 사용법을 안내합니다. 파일 사전은 주요 시스템 파일과 디렉터리의 역할, 경로 및 형식 등을 설명합니다. 학습 목적에 따라 세 가지 사전을 함께 활용할 수 있습니다.",
        link: [
            { label: "사전 바로가기", path: "/dictionary" },
            { label: "사전 이용 가이드", path: "/guide/DICTIONARY" }
        ]
    },
    {
        id: "DICTIONARY_PRACTICE",
        category: "DICTIONARY",
        question: "명령어를 직접 실행하면서 학습할 수 있나요?",
        description: "Linux Lab을 이용하면 웹 브라우저에서 리눅스 명령어를 직접 실행할 수 있습니다. 명령어 사전에서 문법과 옵션을 확인한 뒤 실습 환경에서 직접 실행하며 동작 방식을 학습해보세요.",
        link: [
            { label: "Linux Lab", path: "/lab/entry" },
            { label: "사전 바로가기", path: "/dictionary" }
        ]
    },
    {
        id: "DICTIONARY_MEMO",
        category: "DICTIONARY",
        question: "사전에서 학습한 내용을 따로 기록할 수 있나요?",
        description: "각 사전의 개인 메모 기능을 통해 학습한 내용이나 기억하고 싶은 정보를 기록할 수 있습니다. 작성한 메모는 마이페이지에서 다시 확인하고 관리할 수 있습니다.",
        link: [
            { label: "내 메모", path: "/mypage/memo" }
        ]
    },
    {
        id: "DICTIONARY_COMPARISON",
        category: "DICTIONARY",
        question: "두 사전을 서로 비교할 수 있나요?",
        description: "사전 비교 기능을 통해 두 사전의 상세 콘텐츠를 하나의 화면에서 나란히 확인할 수 있습니다. 사전 목록, 검색 결과, 사전 상세 페이지 등에서 비교 대상을 선택할 수 있으며, 개념·명령어·파일 사전 간의 교차 비교도 가능합니다.",
        link: [
            { label: "사전 바로가기", path: "/dictionary" },
            { label: "사전 이용 가이드", path: "/guide/DICTIONARY" }
        ]
    },
    {
        id: "DICTIONARY_COMPARISON_DESCRIPTION",
        category: "DICTIONARY",
        question: "사전 비교 화면에서 비교 설명이 표시되지 않는 이유는 무엇인가요?",
        description: "비교 설명은 별도의 비교 콘텐츠가 등록된 사전 조합에 한하여 제공됩니다. 비교 설명이 등록되지 않은 경우에도 두 사전의 상세 콘텐츠를 나란히 확인하며 비교할 수 있습니다.",
        link: [
            { label: "사전 이용 가이드", path: "/guide/DICTIONARY" }
        ]
    },
    {
        id: "DICTIONARY_GRAPH",
        category: "DICTIONARY",
        question: "사전 관계 그래프는 어떤 기능인가요?",
        description: "사전 관계 그래프는 사전 간의 연관 관계를 시각적으로 표현하는 기능입니다. 서로 연결된 개념, 명령어 및 파일을 탐색하면서 개별적인 학습 내용을 연결하고 리눅스의 전체적인 구조를 이해하는 데 활용할 수 있습니다.",
        link: [
            { label: "사전 바로가기", path: "/dictionary" }
        ]
    },
    {
        id: "DICTIONARY_FILE_TREE",
        category: "DICTIONARY",
        question: "파일 사전을 디렉터리 구조로 확인할 수 있나요?",
        description: "파일 사전의 전체 보기 화면에서는 등록된 파일과 디렉터리를 계층 구조로 확인할 수 있습니다. 디렉터리를 펼치거나 접으며 원하는 파일을 탐색하고, 등록된 항목을 선택하여 상세 내용을 확인할 수 있습니다. 해당 계층 구조는 사전에 등록된 항목을 기준으로 구성되며 실제 리눅스 시스템의 전체 파일을 나타내는 것은 아닙니다.",
        link: [
            { label: "사전 바로가기", path: "/dictionary" }
        ]
    },
    {
        id: "DICTIONARY_HOTKEY",
        category: "DICTIONARY",
        question: "명령어의 단축키도 확인할 수 있나요?",
        description: "vi, vim, nano, emacs, top 등 단축키가 등록된 명령어는 사전 상세 페이지에서 단축키 목록을 확인할 수 있습니다. 단축키 사이의 + 기호는 동시 입력을, → 기호는 순차 입력을 의미합니다. 단축키 목록은 기본적으로 접혀 있으며 펼치기 버튼을 통해 확인할 수 있습니다.",
        link: [
            { label: "명령어 사전", path: "/dictionary" }
        ]
    },

    // 시험
    {
        id: "EXAM_MODE",
        category: "EXAM",
        question: "자유 모드와 시험 모드는 무엇이 다른가요?",
        description: "자유 모드는 사용자가 원하는 학습 범위와 문제 수를 선택하여 집중적으로 학습하는 방식입니다. 시험 모드는 정해진 시험 출제 조건과 제한 시간에 따라 문제를 풀고 자신의 실력을 점검하는 방식입니다.",
        link: [
            { label: "시험 바로가기", path: "/exam" }
        ]
    },
    {
        id: "EXAM_PROBLEM_SOURCE",
        category: "EXAM",
        question: "Linub의 시험 문제는 실제 자격시험 기출문제인가요?",
        description: "Linub의 시험 문제는 리눅스 관련 개념과 자격시험 출제 범위를 바탕으로 학습 및 실력 점검을 목적으로 제공됩니다. 실제 자격시험의 기출문제와 동일하지 않을 수 있으며, 시험 결과가 실제 자격시험의 합격을 보장하지는 않습니다.",
        link: [
            { label: "자격시험 준비 가이드", path: "/guide/CERTIFICATION" }
        ]
    },
    {
        id: "EXAM_RESULT",
        category: "EXAM",
        question: "시험을 완료하면 결과를 확인할 수 있나요?",
        description: "시험을 제출하면 시험 결과를 통해 자신의 학습 성과를 확인할 수 있습니다. 완료한 시험의 기록은 마이페이지의 시험 기록 메뉴에서도 확인할 수 있습니다.",
        link: [
            { label: "시험 기록", path: "/mypage/exam-history" }
        ]
    },
    {
        id: "EXAM_WRONG_PROBLEM",
        category: "EXAM",
        question: "틀린 문제를 다시 풀 수 있나요?",
        description: "시험에서 틀린 문제는 오답 목록에 기록됩니다. 마이페이지에서 틀린 문제를 확인하고 원하는 문제를 선택하여 다시 풀 수 있습니다. 선택한 오답을 PDF 시험지로 생성하여 복습하는 것도 가능합니다.",
        link: [
            { label: "틀린 문제", path: "/mypage/wrong-problems" },
            { label: "오답 학습 가이드", path: "/guide/WRONG_PROBLEM" }
        ]
    },
    {
        id: "EXAM_BOOKMARK",
        category: "EXAM",
        question: "관심 있는 문제를 따로 저장할 수 있나요?",
        description: "복습하고 싶거나 중요하다고 생각하는 문제를 북마크하여 별도로 관리할 수 있습니다. 저장한 문제는 마이페이지의 북마크한 문제 메뉴에서 확인할 수 있습니다.",
        link: [
            { label: "북마크한 문제", path: "/mypage/bookmark-problems" }
        ]
    },

    // PDF
    {
        id: "PDF_CREATION",
        category: "PDF",
        question: "PDF 문제집은 어떻게 생성하나요?",
        description: "PDF 생성을 지원하는 화면에서 문제지 유형과 출제 조건을 설정한 뒤 PDF 시험지를 생성할 수 있습니다. 틀린 문제 중 원하는 문제를 선택하여 자신만의 오답 문제집을 만드는 것도 가능합니다.",
        link: [
            { label: "시험 바로가기", path: "/exam" },
            { label: "틀린 문제", path: "/mypage/wrong-problems" },
            { label: "PDF 활용 가이드", path: "/guide/PDF" }
        ]
    },
    {
        id: "PDF_DOWNLOAD",
        category: "PDF",
        question: "생성했던 PDF를 다시 다운로드할 수 있나요?",
        description: "생성한 PDF 시험지는 마이페이지의 내 시험지 메뉴에서 확인하고 다시 다운로드할 수 있습니다. 단, 보관 기간이 지난 파일은 다운로드할 수 없습니다.",
        link: [
            { label: "내 시험지", path: "/mypage/pdfs" }
        ]
    },
    {
        id: "PDF_RETENTION",
        category: "PDF",
        question: "PDF 파일은 얼마나 보관되나요?",
        description: "생성된 PDF 파일은 7일간 보관되며, 보관 기간이 지나면 자동으로 영구 삭제됩니다. 장기간 보관이 필요한 파일은 삭제되기 전에 다운로드해주세요.",
        link: [
            { label: "내 시험지", path: "/mypage/pdfs" }
        ]
    },
    {
        id: "PDF_DAILY_LIMIT",
        category: "PDF",
        question: "PDF 시험지는 하루에 몇 번 생성할 수 있나요?",
        description: "PDF 시험지는 하루 최대 10회까지 생성할 수 있습니다. 생성 횟수가 제한되어 있으므로 필요한 문제와 출제 조건을 확인한 후 생성하는 것을 추천합니다.",
        link: [
            { label: "PDF 활용 가이드", path: "/guide/PDF" }
        ]
    },
    {
        id: "PDF_EXAM_HISTORY",
        category: "PDF",
        question: "PDF를 다운로드하면 시험 응시 기록에 포함되나요?",
        description: "아니요. PDF 생성 및 다운로드는 웹에서 실제 문제를 풀고 제출하는 과정과 구분됩니다. 따라서 PDF 시험지를 다운로드하는 것만으로 시험 응시 기록이 생성되지는 않습니다.",
        link: []
    },
    {
        id: "PDF_SHARING",
        category: "PDF",
        question: "PDF 문제집을 다른 사람에게 공유해도 되나요?",
        description: "PDF에 포함된 콘텐츠의 저작권과 이용 조건에 따라 공유 가능 여부가 달라질 수 있습니다. Linub가 제작한 자료와 제3자가 권리를 가진 자료의 이용 조건은 다를 수 있으므로, 외부 공유 또는 재배포 전에 관련 이용 조건을 확인해주세요.",
        link: [
            { label: "서비스 이용 안내", path: "/guide/SERVICE_GUIDE" }
        ]
    },

    // Linux Lab
    {
        id: "LINUX_LAB_INTRODUCTION",
        category: "LINUX_LAB",
        question: "Linux Lab은 어떤 기능인가요?",
        description: "Linux Lab은 웹 브라우저에서 실제 리눅스 명령어를 실행하고 실습할 수 있는 기능입니다. 별도의 리눅스 설치나 가상 머신 구성 없이 독립된 실습 환경에서 명령어 사용법, 파일 관리, 프로세스 관리 등 다양한 리눅스 기능을 학습할 수 있습니다.",
        link: [
            { label: "Linux Lab", path: "/lab/entry" },
            { label: "Linux Lab 이용 가이드", path: "/guide/LINUX_LAB" }
        ]
    },
    {
        id: "LINUX_LAB_AVAILABILITY",
        category: "LINUX_LAB",
        question: "Linux Lab은 누구나 이용할 수 있나요?",
        description: "Linub에 로그인한 사용자는 Linux Lab을 이용할 수 있습니다. 다만 서버 자원 보호를 위해 동시에 이용할 수 있는 실습 환경의 수가 제한되어 있으며, 모든 실습 환경이 사용 중인 경우 새로운 실습을 시작할 수 없습니다.",
        link: [
            { label: "Linux Lab", path: "/lab/entry" }
        ]
    },
    {
        id: "LINUX_LAB_START",
        category: "LINUX_LAB",
        question: "Linux Lab 실습은 어떻게 시작하나요?",
        description: "Linux Lab 페이지에서 이용 가능한 실습 환경의 수를 확인한 뒤 원하는 리눅스 환경과 실습 사양을 선택해주세요. 실습 시작 버튼을 누르면 개인 실습 환경이 생성되며, 웹 터미널을 통해 리눅스 명령어를 입력하고 실행할 수 있습니다.",
        link: [
            { label: "Linux Lab", path: "/lab/entry" },
            { label: "Linux Lab 이용 가이드", path: "/guide/LINUX_LAB" }
        ]
    },
    {
        id: "LINUX_LAB_ENVIRONMENT",
        category: "LINUX_LAB",
        question: "어떤 리눅스 배포판에서 실습할 수 있나요?",
        description: "Linux Lab에서는 제공되는 리눅스 배포판과 실습 환경 중 원하는 환경을 선택할 수 있습니다. 배포판에 따라 기본적으로 제공되는 명령어, 패키지 및 설정 방식이 다를 수 있습니다. 현재 이용 가능한 환경은 실습 시작 화면에서 확인할 수 있습니다.",
        link: [
            { label: "Linux Lab", path: "/lab/entry" }
        ]
    },
    {
        id: "LINUX_LAB_SPECIFICATION",
        category: "LINUX_LAB",
        question: "실습 사양은 무엇인가요?",
        description: "실습 사양은 실습 환경에서 사용할 수 있는 CPU, 메모리, 디스크 공간 및 프로세스 수 등의 자원 제한을 의미합니다. 학습하려는 내용에 적합한 사양을 선택하여 실습할 수 있으며, 사양별 자원 제한은 실습 시작 화면에서 확인할 수 있습니다.",
        link: [
            { label: "Linux Lab", path: "/lab/entry" },
            { label: "Linux Lab 이용 가이드", path: "/guide/LINUX_LAB" }
        ]
    },
    {
        id: "LINUX_LAB_TIME_LIMIT",
        category: "LINUX_LAB",
        question: "Linux Lab은 한 번에 얼마나 이용할 수 있나요?",
        description: "Linux Lab의 최대 실습 이용 시간은 60분입니다. 실습 화면에서 남은 이용 시간을 확인할 수 있으며, 이용 시간이 만료되면 실습 환경이 자동으로 종료됩니다. 추가 실습이 필요한 경우 새로운 실습 환경을 생성해주세요.",
        link: [
            { label: "Linux Lab 이용 가이드", path: "/guide/LINUX_LAB" }
        ]
    },
    {
        id: "LINUX_LAB_MANUAL_STOP",
        category: "LINUX_LAB",
        question: "이용 시간이 남아 있어도 실습을 종료할 수 있나요?",
        description: "실습 화면의 실습 종료 버튼을 통해 남은 이용 시간과 관계없이 실습을 종료할 수 있습니다. 다른 사용자가 실습 환경을 이용할 수 있도록 학습이 끝난 경우 실습을 종료하는 것을 권장합니다.",
        link: []
    },
    {
        id: "LINUX_LAB_DATA_RETENTION",
        category: "LINUX_LAB",
        question: "실습 중 생성한 파일이나 설정은 저장되나요?",
        description: "Linux Lab은 일시적으로 생성되는 실습 환경입니다. 실습이 종료되면 해당 환경에서 생성한 파일, 변경한 설정 및 작업 내용은 삭제되며, 새로운 실습 환경에 이전 작업 내용이 유지되지 않습니다. 필요한 내용은 실습이 종료되기 전에 별도로 기록해주세요.",
        link: [
            { label: "Linux Lab 이용 가이드", path: "/guide/LINUX_LAB" }
        ]
    },
    {
        id: "LINUX_LAB_COMMAND_RESTRICTION",
        category: "LINUX_LAB",
        question: "모든 리눅스 명령어를 사용할 수 있나요?",
        description: "실습 환경에는 학습에 필요한 주요 리눅스 명령어가 제공됩니다. 다만 선택한 배포판과 설치된 패키지에 따라 사용할 수 있는 명령어가 다를 수 있으며, 서비스의 보안과 안정성을 위해 일부 권한 및 시스템 기능의 사용이 제한될 수 있습니다.",
        link: [
            { label: "Linux Lab 이용 가이드", path: "/guide/LINUX_LAB" }
        ]
    },

    // 계정 및 인증
    {
        id: "ACCOUNT_CERTIFICATION_PURPOSE",
        category: "ACCOUNT",
        question: "자격증 인증은 왜 필요한가요?",
        description: "Linub는 자격증 인증 정보를 활용하여 일부 기능의 사용자 권한을 구분합니다. 특히 문제 심사 기능은 사용자의 자격 인증 수준과 심사 조건에 따라 이용 권한이 달라질 수 있습니다.",
        link: [
            { label: "자격 인증 요청", path: "/mypage/certification" }
        ]
    },
    {
        id: "ACCOUNT_CERTIFICATION_REQUEST",
        category: "ACCOUNT",
        question: "자격증은 어떻게 인증하나요?",
        description: "마이페이지의 자격 인증 요청 메뉴에서 보유한 자격증 종류를 선택하고 증빙자료를 제출할 수 있습니다. 제출한 인증 요청은 검토 과정을 거쳐 처리됩니다.",
        link: [
            { label: "자격 인증 요청", path: "/mypage/certification" }
        ]
    },
    {
        id: "ACCOUNT_PROFILE",
        category: "ACCOUNT",
        question: "닉네임이나 프로필 사진을 변경할 수 있나요?",
        description: "마이페이지의 개요 화면에서 프로필 수정 기능을 이용하면 닉네임, 프로필 사진, 자기소개를 변경할 수 있습니다.",
        link: [
            { label: "마이페이지", path: "/mypage/intro" }
        ]
    },
    {
        id: "ACCOUNT_NOTIFICATION",
        category: "ACCOUNT",
        question: "서비스 알림은 어디에서 확인할 수 있나요?",
        description: "로그인 후 화면 우측 상단의 종 아이콘을 통해 알림을 확인할 수 있습니다. 서비스 이용 중 확인이 필요한 주요 소식이나 처리 결과 등이 발생하면 알림이 제공됩니다. 읽지 않은 알림이 있는 경우 종 아이콘의 표시가 변경됩니다.",
        link: []
    },
    {
        id: "ACCOUNT_NOTIFICATION_READ",
        category: "ACCOUNT",
        question: "알림을 읽음 처리하려면 어떻게 해야 하나요?",
        description: "알림 목록에서 개별 알림을 선택하면 해당 알림을 읽음 처리할 수 있습니다. 알림 화면 상단의 모두 읽음 버튼을 이용하면 읽지 않은 알림을 한 번에 읽음 처리할 수 있습니다.",
        link: []
    },
    {
        id: "ACCOUNT_NOTIFICATION_RETENTION",
        category: "ACCOUNT",
        question: "알림은 얼마나 보관되나요?",
        description: "알림은 수신일로부터 30일간 보관됩니다. 읽음 여부와 관계없이 30일이 지난 알림은 자동으로 삭제되며, 삭제된 알림은 알림 목록에서 다시 확인할 수 없습니다.",
        link: []
    },

    // 커뮤니티
    {
        id: "COMMUNITY_INTRODUCTION",
        category: "COMMUNITY",
        question: "커뮤니티에서는 어떤 활동을 할 수 있나요?",
        description: "커뮤니티에서는 공지사항을 확인하고, 자유게시판과 질문게시판 등을 통해 다른 사용자들과 리눅스 관련 정보와 의견을 공유할 수 있습니다. 서비스에 대한 개선 의견을 전달하거나 문제를 신고할 수 있는 게시판도 제공됩니다.",
        link: [
            { label: "커뮤니티 바로가기", path: "/community" }
        ]
    },
    {
        id: "COMMUNITY_REPORT",
        category: "COMMUNITY",
        question: "서비스에 건의하거나 문제를 신고하려면 어떻게 해야 하나요?",
        description: "커뮤니티의 건의/신고 게시판을 이용할 수 있습니다. 서비스 이용 중 발생한 문제나 개선 의견을 구체적으로 작성해주세요. 개인정보가 포함되어 있거나 공개적으로 작성하기 어려운 내용은 문의하기 기능을 이용해주세요.",
        link: [
            { label: "커뮤니티 바로가기", path: "/community" },
            { label: "문의하기", path: "/guide/PRIVATE_SUPPORT" }
        ]
    },
    {
        id: "COMMUNITY_PRIVATE_SUPPORT",
        category: "COMMUNITY",
        question: "다른 사용자에게 공개하지 않고 문의할 수 있나요?",
        description: "Linub 가이드의 문의하기 기능을 통해 서비스 이용 중 발생한 문제나 궁금한 사항을 비공개로 문의할 수 있습니다. 계정 관련 문제나 개인정보가 포함된 문의 등 공개 게시판에 작성하기 어려운 내용은 문의하기 기능을 이용해주세요.",
        link: [
            { label: "문의하기", path: "/guide/PRIVATE_SUPPORT" }
        ]
    },
    {
        id: "COMMUNITY_MY_ACTIVITY",
        category: "COMMUNITY",
        question: "내가 작성한 게시글과 댓글은 어디에서 확인하나요?",
        description: "마이페이지에서 직접 작성한 게시글과 댓글을 각각 확인할 수 있습니다.",
        link: [
            { label: "내가 쓴 글", path: "/mypage/posts" },
            { label: "내가 쓴 댓글", path: "/mypage/comments" }
        ]
    },

    // 문제 제작 및 심사
    {
        id: "PROBLEM_CREATION",
        category: "PROBLEM",
        question: "직접 문제를 제작할 수 있나요?",
        description: "사용자는 직접 문제를 작성하여 등록을 요청할 수 있습니다. 등록 요청된 문제는 검토 및 승인 과정을 거쳐 실제 문제 데이터에 반영될 수 있습니다.",
        link: [
            { label: "문제 작성하기", path: "/problem/request/intro" },
            { label: "문제 제작 가이드", path: "/guide/PROBLEM_CREATION" }
        ]
    },
    {
        id: "PROBLEM_REQUEST_RESULT",
        category: "PROBLEM",
        question: "내가 요청한 문제의 심사 결과는 어디에서 확인하나요?",
        description: "마이페이지의 문제 업로드 요청 메뉴에서 직접 작성한 문제의 등록 요청 내역과 심사 상태를 확인할 수 있습니다.",
        link: [
            { label: "문제 업로드 요청", path: "/mypage/problem-requests" }
        ]
    },
    {
        id: "PROBLEM_REVIEW",
        category: "PROBLEM",
        question: "다른 사용자가 작성한 문제를 심사할 수 있나요?",
        description: "문제 심사 권한이 있는 사용자는 다른 사용자가 등록 요청한 문제를 검토할 수 있습니다. 심사 가능 여부는 자격 인증 상태와 권한 조건에 따라 결정됩니다.",
        link: [
            { label: "자격 인증 요청", path: "/mypage/certification" },
            { label: "문제 심사", path: "/mypage/judge" }
        ]
    },

    // 학습 기록 및 관리
    {
        id: "LEARNING_STATISTICS",
        category: "LEARNING",
        question: "내 학습 기록은 어디에서 확인할 수 있나요?",
        description: "마이페이지에서 총 풀이 문제 수, 정답률, 시험 기록, 누적 학습 일수 등의 정보를 확인할 수 있습니다. 학습 결과를 활용하여 자신의 학습 현황을 점검하고 부족한 부분을 반복해서 학습해보세요.",
        link: [
            { label: "마이페이지", path: "/mypage/intro" },
            { label: "학습 통계 가이드", path: "/guide/STATISTICS" }
        ]
    },
    {
        id: "LEARNING_WRONG_AND_BOOKMARK",
        category: "LEARNING",
        question: "틀린 문제와 북마크한 문제는 어떻게 다른가요?",
        description: "틀린 문제는 시험에서 오답으로 처리된 문제를 기록하는 기능이며, 북마크는 사용자가 다시 학습하고 싶은 문제를 직접 저장하는 기능입니다. 두 기능을 함께 활용하면 복습할 문제를 효율적으로 관리할 수 있습니다.",
        link: [
            { label: "틀린 문제", path: "/mypage/wrong-problems" },
            { label: "북마크한 문제", path: "/mypage/bookmark-problems" }
        ]
    }
];