import book_enable from "@/assets/icon/icon_book_enable.svg";
import terminal from "@/assets/icon/icon_terminal.svg";
import Button from "@/components/common/button/default";
import { useNavigate } from "react-router-dom";
import * as PS from "../styles";
import * as S from "./styles";
import { LAB_ENTRY_DESCRIPTION } from "@/constants/labEntryDescription";

const EXP = [
    {
        enableIcon: terminal,
        title: "브라우저 터미널",
        description: "별도 설치 없이 명령어를 실행하는 환경을 목표로 합니다.",
    },
    {
        enableIcon: book_enable,
        title: "사전과 연결",
        description: "학습한 명령어를 실습으로 자연스럽게 이어갈 수 있도록 준비합니다.",
    },
];

const STEP = [
    {
        key: "이용 현황 확인",
        desc: "현재 사용 중인 실습 환경의 수와 이용 가능한 실습 환경의 수를 확인합니다.",
    },
    {
        key: "실습 환경 선택",
        desc: "실습에 사용할 리눅스 배포판과 버전을 선택합니다.",
    },
    {
        key: "실습 사양 선택",
        desc: "실습 목적에 맞게 CPU, 메모리, 디스크 등의 자원 사양을 선택합니다.",
    },
    {
        key: "실습 시작",
        desc: "선택한 환경과 사양을 기반으로 독립된 실습 환경을 생성합니다.",
    },
    {
        key: "터미널 실습",
        desc: "웹 터미널에서 명령어 실행, 파일 관리, 시스템 설정 등 다양한 실습을 진행합니다.",
    },
    {
        key: "실습 종료",
        desc: "실습을 종료하고 사용 중인 환경을 반환합니다. 실습 중 생성한 데이터는 삭제됩니다.",
    },
];

const ENVIRONMENTS = [
    { name: "Ubuntu", version: "24.04 LTS", enabled: true },
    { name: "Debian", version: "13", enabled: true },
    { name: "Rocky Linux", version: "9", enabled: true },
    { name: "AlmaLinux", version: "9", enabled: false },
    { name: "Fedora", version: "44", enabled: false },
    { name: "openSUSE", version: "Tumbleweed", enabled: false },
    { name: "Alpine Linux", version: "3.23", enabled: false },
    { name: "Arch Linux", version: "Rolling", enabled: false },
];

const SPECS = [
    {
        name: "Basic",
        cpu: "0.25",
        memory: "96 MiB",
        disk: "1 GiB",
        pids: 64,
    },
    {
        name: "Standard",
        cpu: "0.5",
        memory: "128 MiB",
        disk: "1 GiB",
        pids: 128,
    },
    {
        name: "Advanced",
        cpu: "0.75",
        memory: "256 MiB",
        disk: "2 GiB",
        pids: 256,
    },
    {
        name: "Premium",
        cpu: "1.0",
        memory: "512 MiB",
        disk: "4 GiB",
        pids: 512,
    },
];

const Lab = () => {
    const navigate = useNavigate();
    return (
        <PS.ContentContainer>
            <PS.Section>
                <PS.TitleText>Linux Lab이란?</PS.TitleText>
                <PS.ContentText>Linux Lab은 별도의 리눅스 설치 없이 웹 브라우저에서 리눅스 명령어와 시스템 환경을 실습할 수 있는 Linub의 실습 서비스입니다. 사용자별로 독립된 Docker 컨테이너를 제공하며, 웹 터미널을 통해 명령어를 실행할 수 있습니다.</PS.ContentText>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>Linux Lab의 특징</PS.TitleText>
                <S.ExpArea>
                    {
                        EXP.map((item, idx) => (
                            <S.ExpItem key={idx}>
                                <PS.Icon src={item.enableIcon}/>
                                <span
                                    className="typo-heading-3"
                                    style={{
                                        margin: "8px 0"
                                    }}
                                >{item.title}</span>
                                <span
                                    className="typo-content-2"
                                    style={{
                                        color: "var(--color-text-default)"
                                    }}
                                >{item.description}</span>
                            </S.ExpItem>
                        ))
                    }
                </S.ExpArea>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>실습 시작하기</PS.TitleText>
                <S.StartArea>
                    {
                        STEP.map((item, idx) => (
                            <S.StepItem key={idx}>
                                <S.StepCircle
                                    className="terminal typo-content-3"
                                >{String(idx + 1).padStart(2, "0")}</S.StepCircle>
                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "12px",
                                        padding: "16px 24px",
                                        border: "1px solid var(--color-border)",
                                        flex: 1
                                    }}
                                >
                                    <p
                                        className="typo-title-1"
                                        style={{color: "var(--color-text-primary)"}}
                                    >{item.key}</p>
                                    <p
                                        className="typo-content-2"
                                        style={{color: "var(--color-text-default)"}}
                                    >{item.desc}</p>
                                </div>
                            </S.StepItem>
                        ))
                    }
                </S.StartArea>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>실습 환경 목록</PS.TitleText>
                <PS.ContentText>
                    실습 목적에 따라 리눅스 배포판을 선택할 수 있습니다.
                </PS.ContentText>
                <table>
                    <colgroup>
                        <col width="40%" />
                        <col width="35%" />
                        <col width="25%" />
                    </colgroup>
                    <thead>
                        <tr>
                            <th style={{ textAlign: "left" }}>배포판</th>
                            <th style={{ textAlign: "right" }}>버전</th>
                            <th style={{ textAlign: "right" }}>이용 상태</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ENVIRONMENTS.map((item) => (
                            <tr key={item.name}>
                                <S.Td>{item.name}</S.Td>
                                <S.Td>{item.version}</S.Td>
                                <S.Td
                                    style={{
                                        color: item.enabled
                                            ? "var(--color-primary)"
                                            : "var(--color-text-label)",
                                    }}
                                >
                                    {item.enabled ? "이용 가능" : "준비 중"}
                                </S.Td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p
                    className="typo-content-3"
                    style={{ color: "var(--color-text-label)" }}
                >
                    다른 배포판은 순차적으로 제공될 예정입니다.
                </p>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>실습 사양 목록</PS.TitleText>
                <PS.ContentText>
                    실습에 필요한 자원 규모에 따라 사양을 선택할 수 있습니다.
                </PS.ContentText>
                <table>
                    <colgroup>
                        <col width="24%" />
                        <col width="19%" />
                        <col width="19%" />
                        <col width="19%" />
                        <col width="19%" />
                    </colgroup>
                    <thead>
                        <tr>
                            <th style={{ textAlign: "left" }}>사양</th>
                            <th style={{ textAlign: "right" }}>CPU</th>
                            <th style={{ textAlign: "right" }}>메모리</th>
                            <th style={{ textAlign: "right" }}>디스크</th>
                            <th style={{ textAlign: "right" }}>PID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {SPECS.map((item) => (
                            <tr key={item.name}>
                                <S.Td>{item.name}</S.Td>
                                <S.Td>{item.cpu}</S.Td>
                                <S.Td>{item.memory}</S.Td>
                                <S.Td>{item.disk}</S.Td>
                                <S.Td>{item.pids}</S.Td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p
                    className="typo-content-3"
                    style={{ color: "var(--color-text-label)" }}
                >
                    CPU는 코어 기준의 사용량 제한이며, PID는 동시에 생성할
                    수 있는 프로세스 및 스레드 수의 제한을 의미합니다.
                </p>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>이용 시 주의사항</PS.TitleText>
                <ul
                    className="typo-content-2"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                        paddingLeft: "20px",
                        listStyle: "disc",
                    }}
                >
                    {LAB_ENTRY_DESCRIPTION.map((item, idx) => (
                        <li key={idx}
                            style={{color: "var(--color-text-default)"}}
                        >{item}</li>
                    ))}
                </ul>
            </PS.Section>
            <Button
                text="실습 시작"
                onClick={() => navigate("/lab/entry")}
            />
        </PS.ContentContainer>
    );
}

export default Lab;