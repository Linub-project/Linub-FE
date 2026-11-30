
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

export const SpecArea = styled.div`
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

export const SpecItem = styled.button`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 16px;

    width: 100%;
    min-width: 0;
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
        padding: 16px;
    }
`;

export const ItemHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    width: 100%;
`;

export const SpecName = styled.span`
    font-size: 18px;
    font-weight: 700;
    line-height: 1.4;
    color: var(--color-text-primary);

    ${SpecItem}:disabled & {
        color: var(--color-text-label);
    }
`;

export const Status = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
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

export const ResourceArea = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    width: 100%;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
`;

export const ResourceItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    width: 100%;
`;

export const ResourceLabel = styled.span`
    flex-shrink: 0;
    font-size: 12px;
    color: var(--color-text-label);
`;

export const ResourceValue = styled.span`
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--color-text-primary);
    text-align: right;
    white-space: nowrap;

    ${SpecItem}[aria-pressed="true"]:not(:disabled) & {
        color: var(--color-primary);
    }

    ${SpecItem}:disabled & {
        color: var(--color-text-label);
    }
`;
