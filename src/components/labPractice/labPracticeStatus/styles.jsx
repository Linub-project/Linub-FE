import styled, { keyframes } from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

const spin = keyframes`
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
`;

export const Container = styled.div`
    width: 100%;
    min-width: 0;

    background-color: var(--white);
    border: 1px solid var(--color-border);
    border-radius: 6px;
    overflow: hidden;
`;

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    padding: 12px 16px;
    border-bottom: 1px solid var(--color-border);
`;

export const HeaderTitle = styled.span`
    font-size: 14px;
    font-weight: 600;
    color: var(--color-text-primary);
`;

export const Status = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;

    font-size: 12px;
    color: ${({ $variant }) =>
        $variant === "error"
            ? "var(--color-danger)"
            : "var(--color-text-label)"};

    &::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: currentColor;
    }
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    width: 100%;
    height: 480px;
    padding: 24px;
    gap: 24px;

    background-color: var(--color-bg-subtle);
    text-align: center;

    @media (max-width: ${breakpoint.small}) {
        height: 400px;
    }

    @media (max-width: ${breakpoint.xsmall}) {
        height: 320px;
        padding: 16px;
        gap: 16px;
    }
`;

export const Spinner = styled.div`
    width: 40px;
    height: 40px;

    border: 3px solid var(--primary-200);
    border-top-color: var(--color-primary);
    border-radius: 50%;

    animation: ${spin} 0.8s linear infinite;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

export const StatusIcon = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;

    width: 48px;
    height: 48px;
    border-radius: 50%;

    font-size: 24px;
    font-weight: 600;

    color: ${({ $variant }) =>
        $variant === "error"
            ? "var(--color-danger)"
            : "#B45309"};

    background-color: ${({ $variant }) =>
        $variant === "error"
            ? "var(--color-danger-bg)"
            : "#FEF3C7"};
`;

export const MessageArea = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    max-width: 440px;
`;

export const Title = styled.p`
    font-size: 18px;
    font-weight: 600;
    color: var(--color-text-primary);
    word-break: keep-all;
`;

export const Description = styled.p`
    font-size: 14px;
    line-height: 1.6;
    color: var(--color-text-default);
    word-break: keep-all;
`;

export const SubDescription = styled.p`
    font-size: 12px;
    line-height: 1.5;
    color: var(--color-text-label);
    word-break: keep-all;
`;

export const ButtonArea = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
`;