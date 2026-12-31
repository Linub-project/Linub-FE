import * as A from "@/apis/admin";
import { getErrorMessage } from "@/apis/error";
import Button from "@/components/common/button/default";
import { TextArea } from "@/components/common/input/textarea/styles";
import Hr from "@/components/common/layout/hr";
import Pagination from "@/components/common/pagination";
import PrivateImage from "@/components/common/privateImage";
import { useToast } from "@/contexts/toastContext";
import { DATE_FORMAT, formatDate } from "@/utils/dateFormatter";
import { useEffect, useState } from "react";
import * as S from "./styles";

const AdminSupportManagement = ({ menu }) => {
    const { showToast } = useToast();

    const [inquiries, setInquiries] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [pageable, setPageable] = useState({
        page: 0,
        size: 20,
        sort: "createdAt",
        direction: "desc"
    });
    const [reply, setReply] = useState("");
    const [isSend, setIsSend] = useState(false);

    const fetchAllInquiries = async () => {
        try {
            const response = await A.getAllInquiry(pageable);
            setInquiries(response.data);
        } catch (error) {
            showToast(getErrorMessage(error));
        }
    };

    useEffect(() => {
        fetchAllInquiries();
    }, [pageable]);

    const handlePageChange = (page) => {
        if (isSend) return;

        setPageable(prev => ({ ...prev, page }));
        setSelectedItem(null);
        setReply("");
    };

    const handleRequestClick = (item) => {
        if (isSend) return;

        setReply("");

        if (selectedItem?.id === item.id) {
            setSelectedItem(null);
            return;
        }

        setSelectedItem(item);
    };

    const handleSubmitReply = async () => {
        if (
            !selectedItem ||
            selectedItem.status !== "PENDING" ||
            !reply.trim() ||
            isSend
        ) return;

        try {
            setIsSend(true);

            const form = {
                reply: reply.trim()
            };

            await A.processInquiry(selectedItem.id, form);

            setSelectedItem(null);
            setReply("");

            showToast("문의 답변이 등록되었습니다.");

            await fetchAllInquiries();
        } catch (error) {
            showToast(getErrorMessage(error));
        } finally {
            setIsSend(false);
        }
    };

    return (
        <S.Container>
            <S.SubContainer>
                <span
                    className="typo-heading-3"
                    style={{
                        color: "var(--color-text-primary)"
                    }}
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
                    <S.Table
                        style={{
                            borderCollapse: "collapse",
                            width: "100%"
                        }}
                    >
                        <tbody>
                            <tr>
                                <th>ID</th>
                                <th>Email</th>
                                <th>Type</th>
                                <th>Title</th>
                                <th>Status</th>
                                <th>Requested At</th>
                            </tr>

                            {
                                inquiries?.content?.map(item => {
                                    const isSelected =
                                        selectedItem?.id === item.id;

                                    const textColor = isSelected
                                        ? "var(--color-primary)"
                                        : "";

                                    const statusColor =
                                        item.status === "PROCESSED"
                                            ? "var(--color-primary)"
                                            : "var(--color-text-default)";

                                    return (
                                        <tr
                                            key={item.id}
                                            className="typo-content-1"
                                            onClick={() =>
                                                handleRequestClick(item)
                                            }
                                            style={{
                                                backgroundColor: isSelected
                                                    ? "var(--color-primary-bg)"
                                                    : ""
                                            }}
                                        >
                                            <S.Id
                                                title={item.id}
                                                style={{ color: textColor }}
                                            >{item.id.slice(0, 8)}</S.Id>

                                            <S.Email
                                                title={item.email}
                                                style={{ color: textColor }}
                                            >{item.email}</S.Email>

                                            <S.Type
                                                style={{ color: textColor }}
                                            >{item.type}</S.Type>

                                            <S.Title
                                                title={item.title}
                                                style={{ color: textColor }}
                                            >{item.title}</S.Title>

                                            <S.Status
                                                className="typo-title-2"
                                                style={{ color: statusColor }}
                                            >{item.status}</S.Status>

                                            <S.Date
                                                style={{ color: textColor }}
                                            >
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
                                inquiries?.empty && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="typo-content-2"
                                            style={{
                                                padding: "32px 16px",
                                                textAlign: "center",
                                                color: "var(--color-text-label)"
                                            }}
                                        >등록된 문의가 없습니다.</td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </S.Table>
                </div>

                {
                    inquiries && (
                        <Pagination
                            page={inquiries}
                            onChange={handlePageChange}
                        />
                    )
                }
            </S.SubContainer>

            {
                selectedItem && (
                    <S.ManagementArea>
                        <p
                            className="typo-title-1"
                            style={{
                                padding: "12px 16px",
                                color: "var(--color-text-primary)"
                            }}
                        >문의 상세</p>

                        <Hr />

                        <div
                            style={{
                                padding: "12px 16px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "16px"
                            }}
                        >
                            <S.LabelArea>
                                <span>문의 ID</span>
                                <span
                                    style={{
                                        overflowWrap: "anywhere"
                                    }}
                                >{selectedItem.id}</span>
                            </S.LabelArea>

                            <S.LabelArea>
                                <span>이메일</span>
                                <span>{selectedItem.email}</span>
                            </S.LabelArea>

                            <S.LabelArea>
                                <span>문의 유형</span>
                                <span>{selectedItem.type}</span>
                            </S.LabelArea>

                            <S.LabelArea>
                                <span>문의 일시</span>
                                <span>
                                    {formatDate(
                                        selectedItem.createdAt,
                                        DATE_FORMAT.DOT_DATE_TIME
                                    )}
                                </span>
                            </S.LabelArea>

                            <S.LabelArea>
                                <span>상태</span>
                                <span
                                    style={{
                                        color: selectedItem.status === "PROCESSED"
                                            ? "var(--color-primary)"
                                            : "var(--color-text-default)"
                                    }}
                                >{selectedItem.status}</span>
                            </S.LabelArea>

                            <Hr />

                            <S.LabelArea>
                                <span>문의 제목</span>
                                <span>{selectedItem.title}</span>
                            </S.LabelArea>

                            <S.DetailArea>
                                <S.LabelText>문의 내용</S.LabelText>
                                <S.ContentText>
                                    {selectedItem.content}
                                </S.ContentText>
                            </S.DetailArea>

                            {
                                selectedItem.imageUrl &&
                                selectedItem.imageUrl !== "removed" && (
                                    <S.DetailArea>
                                        <S.LabelText className="typo-content-3">
                                            첨부 이미지
                                        </S.LabelText>

                                        <PrivateImage
                                            fetchImage={A.getAdminSupportImage}
                                            resourceKey={selectedItem.id}
                                            revision={selectedItem.imageUrl}
                                            width="100%"
                                        />
                                    </S.DetailArea>
                                )
                            }

                            {
                                selectedItem.status === "PROCESSED" && (
                                    <>
                                        <Hr />

                                        <S.LabelArea>
                                            <span>처리 일시</span>
                                            <span>
                                                {formatDate(
                                                    selectedItem.updatedAt,
                                                    DATE_FORMAT.DOT_DATE_TIME
                                                )}
                                            </span>
                                        </S.LabelArea>

                                        <S.LabelArea>
                                            <span>담당 관리자</span>
                                            <span>
                                                {selectedItem.processorName || "없음"}
                                            </span>
                                        </S.LabelArea>

                                        <S.DetailArea>
                                            <S.LabelText className="typo-content-3">
                                                답변 내용
                                            </S.LabelText>

                                            <S.ContentText className="typo-content-2">
                                                {selectedItem.reply || "등록된 답변이 없습니다."}
                                            </S.ContentText>
                                        </S.DetailArea>
                                    </>
                                )
                            }

                            {
                                selectedItem.status === "PENDING" && (
                                    <>
                                        <Hr />

                                        <S.DetailArea>
                                            <S.LabelText className="typo-content-3">
                                                문의 답변
                                            </S.LabelText>

                                            <TextArea
                                                placeholder="문의에 대한 답변을 입력해주세요."
                                                value={reply}
                                                disabled={isSend}
                                                onChange={e =>
                                                    setReply(e.target.value)
                                                }
                                                style={{
                                                    minHeight: "160px",
                                                    resize: "vertical"
                                                }}
                                            />
                                        </S.DetailArea>

                                        <Button
                                            text="답변 등록"
                                            loadingText="등록 중"
                                            loading={isSend}
                                            disabled={!reply.trim() || isSend}
                                            size="small"
                                            onClick={handleSubmitReply}
                                        />
                                    </>
                                )
                            }
                        </div>
                    </S.ManagementArea>
                )
            }
        </S.Container>
    );
};

export default AdminSupportManagement;
