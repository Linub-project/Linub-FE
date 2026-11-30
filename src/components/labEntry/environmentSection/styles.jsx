
import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    width: 100%;

    > p {
        color: var(--color-text-primary);
    }
`;

export const EnvironmentArea = styled.div`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    width: 100%;
    gap: 12px;

    @media (max-width: ${breakpoint.small}) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: ${breakpoint.xsmall}) {
        grid-template-columns: 1fr;
    }
`;

export const EnvironmentItem = styled.button`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 20px;

    width: 100%;
    min-width: 0;
    min-height: 176px;
    padding: 20px;

    border: 1px solid ${({ $isSelected }) =>
        $isSelected
            ? "var(--color-primary)"
            : "var(--color-border)"};

    border-radius: 6px;

    background-color: ${({ $isSelected }) =>
        $isSelected
            ? "var(--color-primary-bg)"
            : "var(--white)"};

    text-align: left;
    cursor: pointer;
    transition: var(--transition-default);

    &:not(:disabled):hover {
        border-color: var(--color-primary);
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }

    &:disabled {
        background-color: var(--color-bg-subtle);
        cursor: not-allowed;
    }

    @media (max-width: ${breakpoint.xsmall}) {
        min-height: 150px;
        padding: 16px;
    }
`;

export const ItemHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
`;

export const EnvironmentInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
    min-width: 0;
`;

export const EnvironmentName = styled.span`
    color: var(--color-text-primary);
    font-size: 16px;
    font-weight: 700;
    line-height: 1.4;
    overflow-wrap: anywhere;

    ${EnvironmentItem}:disabled & {
        color: var(--color-text-label);
    }
`;

export const Version = styled.span`
    color: var(--color-text-default);
    font-size: 13px;
    line-height: 1.5;

    ${EnvironmentItem}:disabled & {
        color: var(--color-text-label);
    }
`;

export const Status = styled.span`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;

    padding: 4px 8px;
    border-radius: 4px;

    font-size: 11px;
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;

    color: ${({ $enabled, $isSelected }) =>
        !$enabled
            ? "var(--color-text-label)"
            : $isSelected
                ? "var(--color-primary)"
                : "var(--color-text-default)"};

    background-color: ${({ $enabled, $isSelected }) =>
        !$enabled
            ? "var(--color-border)"
            : $isSelected
                ? "var(--white)"
                : "var(--color-bg-subtle)"};
`;

export const ItemDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;

    width: 100%;
    margin-top: auto;
    padding-top: 14px;

    border-top: 1px solid var(--color-border);
`;

export const DetailRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    width: 100%;
`;

export const DetailLabel = styled.span`
    flex-shrink: 0;
    color: var(--color-text-label);
    font-size: 12px;
    font-weight: 500;

    ${EnvironmentItem}:disabled & {
        color: var(--color-text-label);
    }
`;

export const DetailValue = styled.span`
    min-width: 0;
    color: var(--color-text-default);
    font-size: 12px;
    font-weight: 600;
    text-align: right;
    overflow-wrap: anywhere;

    ${EnvironmentItem}:disabled & {
        color: var(--color-text-label);
    }
`;
