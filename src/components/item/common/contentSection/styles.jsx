import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    width: 100%;
    background-color: var(--color-bg-subtle);
`

export const ContentArea = styled.section`
    width: 100%;
    color: var(--color-text-default);
    white-space: normal;

    p {
        margin: 0 0 10px 0;
        line-height: 1.6;
    }

    p:last-child {
        margin-bottom: 0;
    }

    ul {
        padding-left: 0;
        margin: 8px 0;
        list-style: none;
    }

    ul > li {
        position: relative;
        padding-left: 14px;
        line-height: 1.6;
    }

    ul > li::before {
        content: "•";
        position: absolute;
        left: 0;
        top: 0;
    }

    table {
        width: 100%;
        table-layout: fixed;
        border-collapse: collapse;
    }

    th {
        border-bottom: 1px solid var(--color-border);
        white-space: normal;
        overflow: visible;
        text-overflow: clip;
        overflow-wrap: anywhere;
        word-break: normal;
        line-height: 1.6;
    }

    td {
        white-space: normal;
        overflow: visible;
        text-overflow: clip;
        overflow-wrap: anywhere;
        word-break: normal;
        line-height: 1.6;
        padding: 8px 12px;
    }

    a {
        color: var(--color-primary);
        font-weight: 500;
        text-decoration: underline;
        text-underline-offset: 3px;
        overflow-wrap: anywhere;
        transition: var(--transition-default);

        &:hover {
            opacity: 0.75;
        }
    }

    :not(pre) > code {
        padding: 2px 6px;
        border-radius: 4px;
        background-color: var(--neutral-150);
        font-family: Consolas, monospace;
        font-size: 12px;
        overflow-wrap: anywhere;
        white-space: normal;
    }

    strong {
        display: inline-block;
        margin-top: 12px;
        color: var(--color-text-primary);
        font-size: 16px;
        font-weight: 700;
    }
`;