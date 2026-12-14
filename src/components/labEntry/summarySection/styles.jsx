import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
`

export const ChecklistArea = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: var(--white);
    border: 1px solid var(--color-border);
`

export const ChecklistList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    padding: 12px 16px;
    align-items: center;
`

export const ChecklistItem = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
    gap: 24px;

    &:hover {
        scale: 1.005;
    }
`

export const LabelTitle = styled.span`
    font-size: 12px;
    color: var(--color-text-default);
    white-space: nowrap;
`

export const LabelValue = styled.span`
    font-size: 12px;
    color: var(--color-text-default);
    text-align: right;
    width: 80%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`