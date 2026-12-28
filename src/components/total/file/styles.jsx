import { breakpoint } from "@/styles/breakpoint";
import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    min-width: 0;
    padding: 16px;
    background-color: var(--white);
    border: 1px solid var(--color-border);
    border-radius: 6px;

    @media (max-width: ${breakpoint.xsmall}) {
        padding: 8px;
    }
`;

export const NodeContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
`;

export const NodeRow = styled.button`
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 8px 10px;
    border: none;
    border-radius: 4px;
    background-color: transparent;
    text-align: left;
    cursor: pointer;
    transition: var(--transition-default);

    &:hover {
        background-color: var(--color-primary-bg);
    }

    &:hover > span {
        color: var(--color-primary);
    }

    &:focus-visible {
        outline: 1px solid var(--color-primary);
        outline-offset: -1px;
    }
`;

export const ChildrenArea = styled.div`
    display: flex;
    flex-direction: column;
    min-width: 0;
    margin-left: 10px;
    padding-left: 4px;
    border-left: 1px solid var(--color-border);
`;

export const ArrowArea = styled.span`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    width: 12px;
    height: 16px;
`;

export const Arrow = styled.span`
    width: 6px;
    height: 6px;
    border-right: 1.5px solid var(--color-text-label);
    border-bottom: 1.5px solid var(--color-text-label);
    border-radius: 0;
    transform: ${({ $isOpen }) =>
        $isOpen ? "rotate(45deg)" : "rotate(-45deg)"
    };
    transition: transform 0.15s ease;
`;

export const FolderIcon = styled.span`
    position: relative;
    flex-shrink: 0;
    width: 16px;
    height: 12px;
    margin-top: 3px;
    border: 1px solid var(--color-primary);
    border-radius: 2px;
    background-color: ${({ $isOpen }) =>
        $isOpen
            ? "var(--color-primary-bg)"
            : "transparent"
    };

    &::before {
        content: "";
        position: absolute;
        top: -4px;
        left: -1px;
        width: 7px;
        height: 4px;
        border: 1px solid var(--color-primary);
        border-bottom: none;
        border-radius: 2px 2px 0 0;
        background-color: var(--white);
    }
`;

export const FileIcon = styled.span`
    position: relative;
    flex-shrink: 0;
    width: 12px;
    height: 15px;
    margin: 0 2px;
    border: 1px solid var(--color-text-label);
    border-radius: 2px;

    &::before {
        content: "";
        position: absolute;
        top: 5px;
        left: 2px;
        right: 2px;
        height: 1px;
        background-color: var(--color-text-label);
    }

    &::after {
        content: "";
        position: absolute;
        top: 8px;
        left: 2px;
        right: 2px;
        height: 1px;
        background-color: var(--color-text-label);
    }
`;

export const NodeName = styled.span`
    flex-shrink: 0;
    max-width: 100%;
    color: var(--color-text-primary);
    font-family: Consolas, monospace;
    font-weight: ${({ $isDirectory }) =>
        $isDirectory ? 600 : 400
    };
    overflow-wrap: anywhere;
    transition: var(--transition-default);
`;

export const Summary = styled.span`
    flex: 1;
    min-width: 0;
    margin-left: 16px;
    color: var(--color-text-label);
    font-weight: 400;
    text-align: right;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    @media (max-width: ${breakpoint.small}) {
        display: none;
    }
`;