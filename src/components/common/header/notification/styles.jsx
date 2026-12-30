import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.section`
    position: absolute;
    top: calc(100% + 12px);
    right: 0;
    z-index: 100;

    display: flex;
    flex-direction: column;
    width: 360px;
    max-width: calc(100vw - 32px);
    background-color: var(--white);
    border: 1px solid var(--color-border);
    border-radius: 8px;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.08);
    overflow: hidden;

    @media (max-width: ${breakpoint.small}) {
        top: calc(100% + 8px);
        left: 0;
        right: 0;
        width: 100%;
        max-width: none;
    }
`

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    border-bottom: 1px solid var(--color-border);

    > span {
        color: var(--color-text-primary);
    }
`

export const ReadAllButton = styled.button`
    border: none;
    padding: 0;
    background-color: transparent;
    color: var(--color-primary);
    cursor: pointer;
    transition: var(--transition-default);

    &:hover:not(:disabled) {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    &:disabled {
        color: var(--color-text-label);
        cursor: default;
    }
`

export const NotificationList = styled.div`
    display: flex;
    flex-direction: column;
    max-height: min(440px, 65vh);
    overflow-y: auto;
    overscroll-behavior: contain;

    &::-webkit-scrollbar {
        width: 5px;
    }

    &::-webkit-scrollbar-thumb {
        background-color: var(--color-border);
        border-radius: 4px;
    }
`

export const NotificationItem = styled.button`
    display: flex;
    align-items: flex-start;
    gap: 12px;
    width: 100%;
    padding: 14px 16px;
    border: none;
    border-radius: 0;
    text-align: left;
    background-color: ${({ $isRead }) =>
        $isRead
            ? "var(--white)"
            : "var(--color-primary-bg)"
    };
    cursor: pointer;
    transition: var(--transition-default);

    & + & {
        border-top: 1px solid var(--color-border);
    }

    &:hover {
        background-color: var(--color-bg-subtle);
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
    }
`

export const NotificationIcon = styled.span`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: ${({ $backgroundColor }) => $backgroundColor};
    color: ${({ $color }) => $color};
    font-size: 14px;
    font-weight: 600;
`

export const ContentArea = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    gap: 3px;
`

export const Title = styled.span`
    color: var(--color-text-primary);
    font-weight: ${({ $isRead }) => $isRead ? 400 : 600};
    line-height: 1.5;
    overflow-wrap: anywhere;
`

export const Content = styled.span`
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    color: var(--color-text-label);
    line-height: 1.5;
`

export const Time = styled.span`
    color: var(--color-text-label);
    font-weight: 300;
`

export const UnreadDot = styled.span`
    flex-shrink: 0;
    width: 7px;
    height: 7px;
    margin-top: 7px;
    border-radius: 50%;
    background-color: var(--color-primary);
`

export const EmptyArea = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 8px;
    min-height: 160px;
    padding: 24px 16px;

    > span:first-child {
        color: var(--color-text-default);
    }

    > span:last-child {
        color: var(--color-text-label);
    }
`

export const ErrorText = styled.p`
    padding: 10px 16px;
    color: var(--color-text-default);
    background-color: var(--color-bg-subtle);
    font-size: 12px;
`

export const HeaderTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
`

export const UnreadCount = styled.span`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    border-radius: 10px;
    background-color: var(--color-primary-bg);
    color: var(--color-primary);
    font-weight: 600;
`

export const Footer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 12px 16px;
    border-top: 1px solid var(--color-border);
    background-color: var(--color-bg-subtle);
    color: var(--color-text-label);
    text-align: center;
    line-height: 1.5;
`