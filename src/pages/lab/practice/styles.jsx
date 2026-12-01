import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 100%;
    background-color: var(--color-bg-subtle);
    flex: 1;
`

export const SubContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    max-width: 1200px;
    padding: 40px 24px;
    flex: 1;
    gap: 32px;

    @media (max-width: ${breakpoint.small}) {
        flex-direction: column;
    }
`

export const LeftContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 32px;
    flex: 1;
    min-width: 0;

    @media (max-width: ${breakpoint.small}) {
        width: 100%;
    }
`

export const RightContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 32px;
    width: fit-content;
    max-width: 100%;

    @media (max-width: ${breakpoint.small}) {
        width: 100%;
    }
`

export const ControlButton = styled.button`
    padding: 8px 12px;
    border: 1px solid var(--color-border);
    background: var(--white);
    color: ${({ $danger }) => $danger ? "var(--color-danger)" : "var(--color-text-primary)"};
    cursor: pointer;
    &:disabled { opacity: 0.5; cursor: not-allowed; }
`

export const Notice = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    padding: 16px;
    background: var(--white);
    border: 1px solid var(--color-border);
`
