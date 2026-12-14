import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
`

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 6px;
`;

export const RefreshButton = styled.button`
    padding: 4px 8px;
    border: none;
    background-color: transparent;
    color: var(--color-text-label);
    font-size: 12px;
    cursor: pointer;
    transition: var(--transition-default);

    &:hover {
        color: var(--color-primary);
        background-color: var(--color-bg-subtle);
    }
`;

export const Description = styled.p`
    margin-bottom: 16px;
    font-size: 12px;
    color: var(--color-text-label);
`;

export const CommandArea = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
`;

export const CommandButton = styled.button`
    display: inline-flex;
    align-items: center;
    border: none;
    background-color: transparent;
    cursor: pointer;
    transition: var(--transition-default);

    &:hover {
        transform: translateY(-2px);
    }

    &:active {
        transform: translateY(0);
    }
`;