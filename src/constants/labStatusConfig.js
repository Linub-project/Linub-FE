export const LAB_STATUS_CONFIG = {
    LOADING: {
        title: "실습 환경을 확인하고 있어요",
        description: "이용 중인 실습 환경을 불러오고 있습니다.",
        loading: true,
        variant: "default"
    },

    IDLE: {
        title: "이용 중인 실습이 없어요",
        description: "실습 시간이 만료되었거나 이미 종료된 실습입니다.",
        subDescription: "새로운 실습 환경에서 학습을 이어가 보세요.",
        loading: false,
        variant: "default"
    },

    STARTING: {
        title: "실습 환경을 준비하고 있어요",
        description: "선택한 환경과 자원 사양에 맞춰 실습 환경을 구성하고 있습니다.",
        subDescription: "환경 준비가 완료되면 터미널이 자동으로 연결됩니다.",
        loading: true,
        variant: "default"
    },

    STOPPING: {
        title: "실습 환경을 정리하고 있어요",
        description: "실습에 사용된 자원을 반환하고 있습니다.",
        subDescription: "정리가 완료되면 실습 환경 선택 페이지로 이동합니다.",
        loading: true,
        variant: "default"
    },

    PROCESSING: {
        title: "실습 요청을 처리하고 있어요",
        description: "서버에서 요청을 처리하고 있습니다.",
        loading: true,
        variant: "default"
    },

    FAILED: {
        title: "실습 환경에 문제가 발생했어요",
        description: "실습 환경을 정상적으로 이용할 수 없는 상태입니다.",
        subDescription: "실습 상태를 다시 확인해 주세요.",
        loading: false,
        variant: "error"
    },

    INTERRUPTED: {
        title: "실습 연결이 중단되었어요",
        description: "실습 환경이 아직 실행 중입니다.",
        subDescription: "다시 연결하여 실습을 이어갈 수 있습니다.",
        loading: false,
        variant: "warning"
    },

    UNKNOWN: {
        title: "실습 상태를 확인할 수 없어요",
        description: "현재 실습 상태를 다시 확인해 주세요.",
        loading: false,
        variant: "warning"
    },

    EXPIRED: {
        title: "실습 이용 시간이 만료되었어요",
        description: "최대 실습 이용 시간이 모두 경과했습니다.",
        subDescription: "실습 종료 상태를 확인하고 있습니다.",
        loading: false,
        variant: "warning"
    },

    QUERY_FAILED: {
        title: "실습 상태를 확인할 수 없어요",
        description: "서버와의 통신이 원활하지 않습니다.",
        subDescription: "잠시 후 실습 상태를 다시 확인해 주세요.",
        loading: false,
        variant: "error"
    },
};