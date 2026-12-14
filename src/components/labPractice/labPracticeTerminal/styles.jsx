import { breakpoint } from "@/styles/breakpoint";
import styled from "styled-components";

export const Container = styled.div`
    width: 100%;
    min-width: 0;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    overflow: hidden;
    background: var(--white);
`

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
    border-radius: 3px 3px 0 0;
`

export const Title = styled.span`
    font-weight: 600;
    font-size: 14px;
`

export const Actions = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
`

export const Status = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 6px;

    font-size: 12px;
    font-weight: 500;
    color: ${({ $connected }) =>
        $connected
            ? "var(--color-primary)"
            : "var(--color-text-label)"};

    &::before {
        content: "";
        width: 7px;
        height: 7px;
        flex-shrink: 0;
        border-radius: 50%;

        background-color: ${({ $connected }) =>
            $connected
                ? "var(--color-primary)"
                : "var(--color-text-label)"};

        box-shadow: ${({ $connected }) =>
            $connected
                ? "var(--shadow-input)"
                : "none"};
    }

    transition: var(--transition-default);
`

export const Notice = styled.p`
    padding: 8px 16px;
    font-size: 12px;
    background: var(--color-warning-bg);
    color: var(--color-warning-text);
    border-radius: 0;
`

export const TerminalArea = styled.div`
    width: 100%;
    height: 480px;
    padding: 16px;
    background: var(--color-terminal-bg);
    overflow: hidden;
    border-radius: 0;

    @media (max-width: ${breakpoint.small}) {
        height: 400px;
    }

    @media (max-width: ${breakpoint.xsmall}) {
        height: 320px;
        padding: 12px;
    }
`

export const TerminalView = styled.div`
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;

    .xterm-scrollable-element {
        border-radius: 0;
    }

    .xterm,
    .xterm * {
        font-family: Consolas, monospace !important;
        font-variant-ligatures: none;
        font-kerning: none;
        border-radius: 0;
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
`

export const QuickArea = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    background-color: var(--secondary-900);
    padding: 12px 16px;
    border-radius: 0 0 3px 3px;
`

export const QuickChip = styled.button`
    padding: 2px 6px;
    color: var(--neutral-300);
    border: 1px solid var(--neutral-800);
    background-color: var(--neutral-900);
    cursor: pointer;

    &:hover {
        background-color: var(--neutral-800);
    }
`