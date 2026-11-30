import { breakpoint } from "@/styles/breakpoint";
import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
`

export const CapacityArea = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    width: 100%;
    justify-content: space-between;
    align-items: center;
    gap: 12px;

    @media (max-width: ${breakpoint.small}) {
        grid-template-columns: 1fr;
    }
`

export const CapacityItem = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    flex: 1;
    height: 100%;
    padding: 16px 24px;
    border: 1px solid var(--color-border);
`