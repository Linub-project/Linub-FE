import * as U from "@/apis/admin";
import { getErrorMessage } from "@/apis/error";
import Input from "@/components/common/input/default";
import Select from "@/components/common/input/select";
import Pagination from "@/components/common/pagination";
import { useToast } from "@/contexts/toastContext";
import { formatDate } from "@/utils/dateFormatter";
import { useEffect, useState } from "react";
import * as S from "./styles";

const USER_STATUS = [
    { value: "ALL", label: "전체" },
    { value: "ACTIVE", label: "활성" },
    { value: "INACTIVE", label: "비활성" },
    { value: "BAN", label: "금지" },
    { value: "WITHDRAWN", label: "탈퇴" }
];

const CERTIFICATED_STATUS = [
    { value: "ALL", label: "전체" },
    { value: true, label: "인증 완료" },
    { value: false, label: "미인증" },
];

const AdminUserManagement = ({menu}) => {
    const { showToast } = useToast();
    const [users, setUsers] = useState([]);
    const [pageable, setPageable] = useState({
        page: 0,
        size: 20,
        sort: "id",
        direction: "asc"
    });
    const [status, setStatus] = useState("ALL");
    const [certificated, setCertificated] = useState("ALL");
    const [keyword, setKeyword] = useState("");

    const fetchAllUsers = async () => {
        const condition = {
            status: status === "ALL" ? null : status,
            certificated: certificated === "ALL" ? null : certificated,
            nickname: keyword
        };
        try {
            const response = await U.getAllUsers(condition, pageable);
            setUsers(response.data)
        } catch (error) {
            showToast(getErrorMessage(error));
        }
    }

    const handlePageChange = (page) => {
        setPageable(prev => ({...prev,page}));
        setSelectedItemId(null);
        setOpenModal(false);
    };

    useEffect(() => {
        fetchAllUsers();
    }, [pageable, status, certificated]);

    return (
        <S.Container>
            <span
                className="typo-heading-3"
                style={{color: "var(--color-text-primary)"}}
            >{menu?.label}</span>
            <S.FilterArea>
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >닉네임 검색</span>
                <Input
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="닉네임 입력.."
                    type="search"
                    style={{flex: 1}}
                />
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >상태</span>
                <Select
                    width="fit-content"
                    value={status}
                    options={USER_STATUS}
                    onChange={(e) => setStatus(e.target.value)}
                />
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >인증 여부</span>
                <Select
                    width="fit-content"
                    value={certificated}
                    options={CERTIFICATED_STATUS}
                    onChange={(e) => setCertificated(e.target.value)}
                />
            </S.FilterArea>
            <div
                style={{
                    backgroundColor: "var(--white)",
                    width: "100%",
                    border: "1px solid var(--color-border)",
                    borderRadius: "6px",
                    overflow: "hidden"
                }}
            >
                <S.Table>
                    <tbody>
                        <tr>
                            <th>ID</th>
                            <th>닉네임</th>
                            <th>이메일</th>
                            <th>상태</th>
                            <th>권한</th>
                            <th>자격 인증</th>
                            <th>최근 로그인</th>
                            <th>가입일</th>
                        </tr>
                        {
                            users?.content?.map((item) => {
                                return (
                                    <tr key={item.id}
                                        className="typo-content-1"
                                    >
                                        <td>{item.id}</td>
                                        <td title={item.nickname}>{item.nickname}</td>
                                        <td title={item.email}>{item.email}</td>
                                        <td>{item.status}</td>
                                        <td>{item.role}</td>
                                        <td>{item.certificated === null ? "-" : item.certificated ? "O" : "X"}</td>
                                        <td title={formatDate(item.lastLoginAt)}>{formatDate(item.lastLoginAt) || "-"}</td>
                                        <td title={formatDate(item.createdAt)}>{formatDate(item.createdAt)}</td>
                                    </tr>
                                );
                            })
                        }
                    </tbody>
                </S.Table>
            </div>
            <Pagination
                page={users}
                onChange={handlePageChange}
            />
        </S.Container>
    );
}

export default AdminUserManagement;