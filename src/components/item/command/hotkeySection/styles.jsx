import { breakpoint } from "@/styles/breakpoint";
import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    width: 100%;
    min-width: 0;
    background-color: var(--color-bg-subtle);
`;

export const GuideArea = styled.div`
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;

    span {
        color: var(--color-text-label);
    }
`;

export const HotkeyList = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    background-color: var(--white);
    border: 1px solid var(--color-border);
    border-radius: 6px;
    overflow: hidden;
`;

export const HotkeyArea = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    width: 100%;
    padding: 12px 16px;
    transition: var(--transition-default);

    &:not(:last-child) {
        border-bottom: 1px solid var(--color-border);
    }

    &:hover {
        background-color: var(--color-bg-subtle);
    }

    @media (max-width: ${breakpoint.xsmall}) {
        gap: 8px;
        padding: 12px 16px;
    }
`;

export const KeyArea = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
    min-width: 0;
`;

export const Key = styled.kbd`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    min-width: 26px;
    height: 28px;
    padding: 2px 8px;
    background-color: var(--color-bg-subtle);
    border: 1px solid var(--color-border);
    border-bottom-width: 3px;
    border-radius: 5px;
    color: var(--color-text-primary);
    font-family: Consolas, monospace;
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
`;

export const Connector = styled.span`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    padding: 0 2px;
    font-size: 12px;
    color: ${({ $sequential }) =>
        $sequential
            ? "var(--color-primary)"
            : "var(--color-text-label)"
    };
`;

export const Description = styled.span`
    color: var(--color-text-default);
    overflow-wrap: anywhere;
    font-weight: 300;
`;

export const Header = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    gap: 12px;
`;

export const ToggleButton = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 12px 16px;
    margin-top: ${({ $isOpen }) => $isOpen ? "8px" : "0"};
    background-color: transparent;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    color: var(--color-text-default);
    cursor: pointer;
    transition: var(--transition-default);

    &:hover {
        color: var(--color-primary);
        background-color: var(--color-primary-bg);
        border-color: var(--color-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }
`;

export const ToggleArrow = styled.span`
    display: inline-block;
    width: 7px;
    height: 7px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: ${({ $isOpen }) =>
        $isOpen
            ? "translateY(2px) rotate(225deg)"
            : "translateY(-2px) rotate(45deg)"
    };
    transition: transform 0.2s ease;
`;