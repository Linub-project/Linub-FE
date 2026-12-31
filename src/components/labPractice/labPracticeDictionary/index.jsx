import { breakpoint } from "@/styles/breakpoint";
import { useEffect, useState } from "react";
import { useHref } from "react-router-dom";
import * as S from "./styles";

const MEDIA_QUERY = `(min-width: ${breakpoint.medium})`;

const LabPracticeDictionary = () => {
    const dictionaryUrl = useHref("/dictionary");

    const [isVisible, setIsVisible] = useState(
        () => window.matchMedia(MEDIA_QUERY).matches
    );

    useEffect(() => {
        const media = window.matchMedia(MEDIA_QUERY);

        const handleChange = (e) => {
            setIsVisible(e.matches);
        };

        media.addEventListener("change", handleChange);
        setIsVisible(media.matches);

        return () => {
            media.removeEventListener("change", handleChange);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <S.Container>
            <S.Header>
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-primary)"}}
                >리눅스 사전</span>
                <span
                    className="typo-content-3"
                    style={{color: "var(--color-text-label)"}}
                >실습과 함께 사전을 활용해보세요.</span>
            </S.Header>

            <S.DictionaryFrame
                src={dictionaryUrl}
                title="Linub 리눅스 사전"
            />
        </S.Container>
    );
};

export default LabPracticeDictionary;