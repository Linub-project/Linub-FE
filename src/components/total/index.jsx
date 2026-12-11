import * as D from "@/apis/dictionary";
import GraphView from "@/components/total/graph";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import * as S from "./styles";

const Total = () => {
    const { category } = useParams();
    const [data, setData] = useState();

    const fetchDictionary = async () => {
        try {
            const response = await D.getDictionaryGraph(category?.toUpperCase());
            setData(response.data);
        } catch (error) {
        }
    }

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "smooth"});
        fetchDictionary();
    }, [category])

    return (
        <S.Container>
            <S.SubContainer>
                <GraphView data={data} />
            </S.SubContainer>
        </S.Container>
    );
};

export default Total;