import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;

    width: 100%;
    min-width: 240px;
    padding: 16px;
    gap: 4px;

    background-color: var(--color-primary-bg);
    border: 1px solid var(--color-primary-border);
    border-radius: 6px;
`;

export const Keyboard = styled.kbd`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: fit-content;
    min-width: 48px;
    padding: 2px 6px;
    line-height: 1.4;
    white-space: nowrap;
    color: var(--primary-800);
    background-color: var(--primary-100);
    border: 1px solid var(--primary-300);
    border-bottom: 2px solid var(--primary-300);
    border-radius: 4px;
`;

export const Label = styled.span`
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
    color: var(--primary-800);
    word-break: keep-all;
`;

export const TipItem = styled.div`
    display: grid;
    grid-template-columns: 64px 1fr;
    align-items: center;
    gap: 6px;
    width: 100%;
    padding: 4px 0;
`;