import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    justify-content: space-between;
    background-color: var(--color-bg-subtle);
    width: 100%;
    gap: 24px;

    @media (max-width: ${breakpoint.medium}) {
        flex-direction: column;
    }
`

export const SubContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    background-color: var(--color-bg-subtle);
    flex: 1;
    min-width: 0;
    gap: 24px;
`

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;

    @media (max-width: ${breakpoint.small}) {
        th:nth-child(6),
        td:nth-child(6),
        th:nth-child(2),
        td:nth-child(2),
        th:nth-child(3),
        td:nth-child(3) {
            display: none;
        }
    }
`;

export const Id = styled.td`
    color: var(--color-text-default);
    white-space: nowrap;
`

export const Email = styled.td`
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`

export const Type = styled.td`
    color: var(--color-text-default);
    white-space: nowrap;
`

export const Title = styled.td`
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`

export const Status = styled.td`
    color: var(--color-text-default);
    white-space: nowrap;
`

export const Date = styled.td`
    color: var(--color-text-default);
    white-space: nowrap;
`

export const ManagementArea = styled.div`
    display: flex;
    flex-direction: column;
    background-color: var(--white);
    border: 1px solid var(--color-border);
    width: 320px;
    flex-shrink: 0;
    min-width: 0;
    align-self: flex-start;

    @media (max-width: ${breakpoint.medium}) {
        width: 100%;
    }
`

export const LabelArea = styled.div`
    display: flex;
    justify-content: flex-start;
    font-size: 12px;

    > span:first-child {
        width: 100px;
        flex-shrink: 0;
        color: var(--color-text-default);
    }

    > span:last-child {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    @media (max-width: ${breakpoint.medium}) {
        flex-direction: column;
    }
`

export const DetailArea = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 8px;
    min-width: 0;
    font-size: 12px;
`

export const LabelText = styled.span`
    color: var(--color-text-default);
`

export const ContentText = styled.p`
    font-size: 12px;
    color: var(--color-text-primary);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: 1.6;
`