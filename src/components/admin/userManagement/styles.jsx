import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    background-color: var(--color-bg-subtle);
    width: 100%;
    gap: 24px;
`

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;

    @media (max-width: ${breakpoint.medium}) {
        th:nth-child(7),
        td:nth-child(7) {
            display: none;
        }
        th:nth-child(8),
        td:nth-child(8) {
            display: none;
        }
    }

    @media (max-width: ${breakpoint.small}) {
        th:nth-child(5),
        td:nth-child(5) {
            display: none;
        }
        th:nth-child(6),
        td:nth-child(6) {
            display: none;
        }
    }
`

export const FilterArea = styled.div`
    display: flex;
    width: 100%;
    align-items: center;
    gap: 16px;

    @media (max-width: ${breakpoint.small}) {
        flex-direction: column;
        align-items: flex-start;
    }
`