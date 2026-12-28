import * as D from "@/apis/dictionary";
import FolderView from "@/components/total/file";
import GraphView from "@/components/total/graph";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import * as S from "./styles";

const Total = () => {
    const { category } = useParams();
    const [graphData, setGraphData] = useState();
    const [folderData, setFolderData] = useState();

    const fetchDictionary = async () => {
        try {
            const graphResponse = await D.getDictionaryGraph(category?.toUpperCase());
            const folderResponse = await D.getDictionaryFolder();
            setGraphData(graphResponse.data);
            setFolderData(folderResponse.data);
        } catch (error) {
        }
    }

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "smooth"});
        fetchDictionary();
    }, [category])

    const getTitle = () => {
        switch(category) {
            case "concept": return "개념";
            case "command": return "명령어";
            case "file": return "파일";
            default: return "사전"
        }
    }

    return (
        <S.Container>
            <S.Wrapper>
                <S.HeaderArea>
                    <span className="typo-heading-1">
                        {getTitle()} 사전 전체 보기
                    </span>
                    <span className="typo-content-2">
                        {
                            category === "file"
                                ? "파일의 계층 구조와 사전 간의 관계를 확인할 수 있습니다."
                                : "사전 간의 관계를 시각적으로 탐색할 수 있습니다."
                        }
                    </span>
                </S.HeaderArea>
                <S.SubContainer>
                    {
                        category === "file" && (
                            <S.FolderArea>
                                <FolderView data={folderData} />
                            </S.FolderArea>
                        )
                    }
                    <S.GraphArea>
                        <GraphView data={graphData} />
                    </S.GraphArea>
                </S.SubContainer>
            </S.Wrapper>
        </S.Container>
    );
};

export default Total;