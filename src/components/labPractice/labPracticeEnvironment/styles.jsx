import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;

    width: 100%;
    min-width: 220px;
    padding: 12px 16px;
    border: 1px solid var(--color-border);
    border-radius: 6px;
    background-color: var(--white);
`

export const Title = styled.p`
    font-size: 14px;
    font-weight: 700;
    color: var(--color-text-primary);
`;

export const EnvironmentArea = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
`;

export const EnvironmentName = styled.p`
    font-size: 15px;
    font-weight: 600;
    color: var(--color-text-primary);
    line-height: 1.5;
`;

export const Label = styled.span`
    font-size: 12px;
    font-weight: 400;
    color: var(--color-text-label);
    white-space: nowrap;
`;

export const TimeArea = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
`;

export const InformationRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    width: 100%;
`;

export const TimeValue = styled.span`
    font-size: 14px;
    font-weight: 600;
    color: var(--color-primary);
`;

export const TotalTime = styled.span`
    align-self: flex-end;
    font-size: 11px;
    color: var(--color-text-label);
`;

export const ResourceArea = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
`;

export const Value = styled.span`
    min-width: 0;
    font-size: 12px;
    font-weight: 500;
    color: var(--color-text-primary);
    text-align: right;
    overflow-wrap: anywhere;
`;