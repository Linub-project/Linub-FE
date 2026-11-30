import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    background-color: var(--white);
    border: 1px solid var(--color-border);
    border-radius: 6px;
`

export const Header = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    width: 100%;
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
`;

export const Title = styled.span`
    color: var(--color-text-primary);
    font-size: 14px;
    font-weight: 600;
`;

export const Status = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;

    color: var(--color-text-label);
    font-size: 12px;

    &::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: var(--color-text-label);
    }
`;

export const TerminalArea = styled.div`
    width: 100%;
    height: 480px;
    padding: 16px;
    background-color: #0F172A;
    box-sizing: border-box;
    overflow: hidden;

    @media (max-width: ${breakpoint.small}) {
        height: 400px;
    }

    @media (max-width: ${breakpoint.xsmall}) {
        height: 320px;
        padding: 12px;
    }
`;

export const TerminalView = styled.div`
    width: 100%;
    height: 100%;
    min-width: 0;

    .xterm,
    .xterm * {
        font-family: Consolas, monospace;
        font-variant-ligatures: none;
        font-kerning: none;
    }

    .xterm .xterm-rows {
        color: #E2E8F0;
    }

    .xterm .xterm-rows > div {
        color: inherit;
    }

    .xterm .xterm-rows > div > span:not([class*="xterm-fg-"]) {
        color: inherit;
    }
`;