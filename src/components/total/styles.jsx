import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    border-bottom: 1px solid var(--color-border);
    background-color: var(--color-bg-subtle);

    @media (max-width: ${breakpoint.small}) {
        padding: 24px 16px;
    }
`;

export const SubContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 24px;
    width: 100%;
    max-width: 1200px;
    min-width: 0;

    @media (max-width: ${breakpoint.medium}) {
        gap: 16px;
    }

    @media (max-width: ${breakpoint.small}) {
        flex-direction: column;
    }
`;

export const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
    max-width: 1200px;
    min-width: 0;
    padding: 40px 24px;
`;

export const HeaderArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    width: 100%;

    > span:first-child {
        color: var(--color-text-primary);
    }

    > span:last-child {
        color: var(--color-text-default);
    }
`;

export const FolderArea = styled.div`
    flex: 35;
    width: 100%;
    min-width: 0;

    @media (max-width: ${breakpoint.small}) {
        flex: none;
    }
`;

export const GraphArea = styled.div`
    flex: 65;
    width: 100%;
    min-width: 0;

    @media (max-width: ${breakpoint.small}) {
        flex: none;
    }
`;