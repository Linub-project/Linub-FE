import * as A from "@/apis/admin";
import { getErrorMessage } from "@/apis/error";
import Pagination from "@/components/common/pagination";
import { useToast } from "@/contexts/toastContext";
import { DATE_FORMAT, formatDate } from "@/utils/dateFormatter";
import { useEffect, useState } from "react";
import * as S from "./styles";

const AdminProblemRequestManagement = ({menu}) => {
    const { showToast } = useToast();
    const [problems, setProblems] = useState(null);
    const [pageable, setPageable] = useState({
        page: 0,
        size: 20,
        sort: "id",
        direction: "desc"
    });

    const fetchAllProblems = async () => {
        try {
            const response = await A.getAllProblemRequests(pageable);
            setProblems(response.data);
        } catch (error) {
            showToast(getErrorMessage(error));
        }
    }

    const handlePageChange = (page) => {
        setPageable(prev => ({...prev, page}));
    };

    useEffect(() => {
        fetchAllProblems();
    }, [pageable]);

    return (
        <S.Container>
            <span
                className="typo-heading-3"
                style={{color: "var(--color-text-primary)"}}
            >{menu?.label}</span>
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
                            <th>Title</th>
                            <th>Nickname</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Requested At</th>
                        </tr>
                        {
                            problems?.content?.map((item) => {
                                return (
                                    <tr
                                        key={item.id}
                                        className="typo-content-1"
                                    >
                                        <S.Id>{item.id}</S.Id>
                                        <S.Title
                                            title={item.title}
                                        >{item.title}</S.Title>
                                        <S.Nickname>
                                            {item.nickname}
                                        </S.Nickname>
                                        <S.Type>
                                            {item.type}
                                        </S.Type>
                                        <S.Status
                                            className="typo-title-2"
                                            $status={item.status}
                                        >{item.status}</S.Status>
                                        <S.Date>
                                            {formatDate(
                                                item.createdAt,
                                                DATE_FORMAT.DOT_DATE_TIME
                                            )}
                                        </S.Date>
                                    </tr>
                                );
                            })
                        }
                        {
                            problems?.empty && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="typo-content-2"
                                        style={{
                                            padding: "24px",
                                            textAlign: "center",
                                            color: "var(--color-text-label)"
                                        }}
                                    >문제 등록 요청이 없습니다.</td>
                                </tr>
                            )
                        }
                    </tbody>
                </S.Table>
            </div>
            {
                problems && (
                    <Pagination
                        page={problems}
                        onChange={handlePageChange}
                    />
                )
            }
        </S.Container>
    );
}

export default AdminProblemRequestManagement;