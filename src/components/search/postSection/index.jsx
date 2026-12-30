import * as SS from "@/apis/search";
import EmptyStateGlobal from "@/components/common/emptyState/global";
import Pagination from "@/components/common/pagination";
import { getCommunityBoardStyle } from "@/utils/communityBoardStyler";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const PostSection = ({
    keyword,
    page,
    selectedTab,
    onPageChange,
    onViewAll
}) => {
    const navigate = useNavigate();

    const [posts, setPosts] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const isPreview = selectedTab === "ALL";
    const size = isPreview ? 5 : 20;
    const currentPage = isPreview ? 0 : page;

    useEffect(() => {
        let active = true;

        const fetchPosts = async () => {
            setPosts(null);
            setIsError(false);

            if (!keyword.trim()) {
                setIsLoading(false);
                return;
            }

            setIsLoading(true);

            try {
                const pageable = {
                    page: currentPage,
                    size
                };

                const response = await SS.searchPosts(
                    keyword,
                    pageable
                );

                if (active) {
                    setPosts(response.data);
                }
            } catch (error) {
                if (active) {
                    console.error("게시글 검색 실패:", error);
                    setIsError(true);
                }
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        };

        fetchPosts();

        return () => {
            active = false;
        };
    }, [keyword, currentPage, size]);

    const items = posts?.content ?? [];

    return (
        <S.Container>
            <S.Header>
                <p
                    className="typo-title-2"
                    style={{
                        color: "var(--color-text-primary)"
                    }}
                >게시글</p>
                {!isLoading && posts && (
                    <span
                        className="typo-content-3"
                        style={{
                            color: "var(--color-text-default)"
                        }}
                    >총 {posts.totalElements}개</span>
                )}
            </S.Header>
            {!keyword.trim() ? (
                <EmptyStateGlobal
                    title="검색어를 입력해주세요."
                    description="찾고 싶은 게시글의 제목이나 내용을 검색해보세요."
                />
            ) : isLoading ? (
                <S.LoadingArea>
                    검색 중...
                </S.LoadingArea>
            ) : isError ? (
                <EmptyStateGlobal
                    title="검색에 실패했습니다."
                    description="잠시 후 다시 시도해주세요."
                />
            ) : items.length > 0 ? (
                <>
                    <S.DictionaryList>
                        {items.map(item => {
                            const style = getCommunityBoardStyle(item.data.type);

                            return (
                                <S.DictionaryItem
                                    key={item.id}
                                    type="button"
                                    onClick={() =>
                                        navigate(`/community/post/${item.id}`)
                                    }
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px"
                                        }}
                                    >
                                        <span
                                            className="typo-content-3"
                                            style={{
                                                color: `${style.text}`,
                                                backgroundColor: `${style.bg}`,
                                                padding: "2px 6px"
                                            }}
                                        >{item.data.typeName}</span>
                                    </div>
                                    <span
                                        className="typo-title-1"
                                        style={{
                                            color: "var(--color-primary)"
                                        }}
                                    >{item.title}</span>
                                    <p
                                        className="typo-content-2"
                                        style={{
                                            color: "var(--color-text-default)"
                                        }}
                                    >{item.content}</p>
                                </S.DictionaryItem>
                            );
                        })}
                    </S.DictionaryList>
                    {isPreview ? (
                        posts.totalElements > size && (
                            <S.MoreButton
                                type="button"
                                onClick={onViewAll}
                            >게시글 검색 결과 전체 보기</S.MoreButton>
                        )
                    ) : (
                        <Pagination
                            page={posts}
                            onChange={onPageChange}
                        />
                    )}
                </>
            ) : (
                <EmptyStateGlobal
                    title="검색 결과가 없습니다."
                    description="다른 검색어로 시도해보세요."
                />
            )}
        </S.Container>
    );
};

export default PostSection;