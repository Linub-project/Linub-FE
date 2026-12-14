import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
`

export const PrecautionList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;

    width: 100%;
    padding: 16px 20px;

    background-color: var(--white);
    border-left: 3px solid var(--color-primary);
    border-radius: 6px;
`

export const PrecautionItem = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    color: var(--color-text-default);
    line-height: 1.7;

    span {
        min-width: 0;
        overflow-wrap: anywhere;
        word-break: keep-all;
    }
`

export const PrecautionNumber = styled.span`
    flex-shrink: 0;
    min-width: 22px;

    color: var(--color-primary);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.7;
`

export const PrecautionTitle = styled.span`
    display: block;
    color: var(--color-text-primary);
    font-weight: 700;
    border-radius: 0;
`;