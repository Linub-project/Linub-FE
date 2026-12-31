import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    background-color: var(--color-bg-subtle);
    width: 100%;
    min-width: 0;
    gap: 24px;
`

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;

    @media (max-width: ${breakpoint.medium}) {
        th:nth-child(6),
        td:nth-child(6) {
            display: none;
        }
    }

    @media (max-width: ${breakpoint.small}) {
        th:nth-child(3),
        td:nth-child(3) {
            display: none;
        }
    }

    @media (max-width: ${breakpoint.xsmall}) {
        th:nth-child(4),
        td:nth-child(4) {
            display: none;
        }
    }
`

export const Id = styled.td`
    width: 8%;
    color: var(--color-text-default);
    white-space: nowrap;
`

export const Title = styled.td`
    width: 37%;
    text-align: left;
    white-space: normal;
    overflow-wrap: anywhere;
`

export const Nickname = styled.td`
    width: 15%;
    color: var(--color-text-default);
    white-space: nowrap;
`

export const Type = styled.td`
    width: 12%;
    color: var(--color-text-default);
    white-space: nowrap;
`

export const Status = styled.td`
    width: 13%;
    white-space: nowrap;
    color: ${({$status}) => {
        switch ($status) {
            case "ACCEPT":
            case "APPROVED":
                return "var(--color-primary)";
            case "REJECT":
            case "REJECTED":
                return "var(--color-danger)";
            default:
                return "var(--color-text-default)";
        }
    }};
`

export const Date = styled.td`
    width: 15%;
    color: var(--color-text-default);
    white-space: nowrap;
`