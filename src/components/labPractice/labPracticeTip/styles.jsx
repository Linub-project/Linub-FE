import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    background-color: var(--color-primary-bg);
    border: 1px solid var(--color-primary-border);
    width: 100%;
    padding: 12px 16px;
    min-width: 220px;
`

export const Keyboard = styled.span`
    padding: 1px 4px;
    font-size: 12px;
    font-weight: 400;
    color: var(--color-primary);
    background-color: var(--primary-200);
    margin-right: 8px;
`

export const Label = styled.span`
    font-size: 12px;
    color: var(--color-primary);
`