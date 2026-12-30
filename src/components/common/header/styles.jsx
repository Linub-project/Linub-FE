import styled from "styled-components";
import { breakpoint } from "@/styles/breakpoint";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    border-bottom: 1px solid var(--color-border);
    padding: 0 24px;
`

export const SubContainer = styled.div`
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 60px;
`

export const NotificationArea = styled.div`
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;

    @media (max-width: ${breakpoint.small}) {
        position: static;
    }
`

export const NotificationButton = styled.button`
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    padding: 6px;
    border: none;
    border-radius: 6px;
    background-color: ${({ $isOpen }) =>
        $isOpen
            ? "var(--color-bg-subtle)"
            : "transparent"
    };
    cursor: pointer;
    transition: var(--transition-default);

    &:hover {
        background-color: var(--color-bg-subtle);
    }

    &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
    }
`

export const NotificationBadge = styled.span`
    position: absolute;
    top: 3px;
    right: 3px;
    width: 8px;
    height: 8px;
    border: 1.5px solid var(--white);
    border-radius: 50%;
    background-color: var(--color-primary);
`

export const LeftArea = styled.div`
    display: flex;
    align-items: center;
    gap: 30px;
`

export const RightArea = styled.div`
    display: flex;
    gap: 16px;

    .search-area {
        transition: var(--transition-media-query);
        @media (max-width: ${breakpoint.medium}) {
            display: none;
        };
    }
`

export const LogoContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    cursor: pointer;
`

export const LogoText = styled.div`
    transition: var(--transition-media-query);
    @media (max-width: ${breakpoint.small}) {
        display: none;
    };
`

export const DesktopMenuContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6px;

    transition: var(--transition-media-query);
    @media (max-width: ${breakpoint.small}) {
        gap: 3px;
    };
    @media (max-width: ${breakpoint.small}) {
        display: none;
    };
`

export const MobileMenuContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    width: 100%;
    gap: 5px;
    margin-bottom: 14px;

    transition: var(--transition--media-query);
    @media (min-width: ${breakpoint.small}) {
        display: none;
    }
`

export const MenuText = styled.div`
    &:hover {
        background-color: var(--color-bg-subtle);
        cursor: pointer;
    }
    
    padding: 8px 12px;
    color: ${({$isSelected}) => $isSelected ? "var(--color-text-primary)" : "var(--color-text-default)"};
    background-color: ${({$isSelected}) => $isSelected ? "var(--color-bg-subtle)" : ""};
    white-space: nowrap;
    text-align: left;

    transition: var(--transition--media-query);
    @media (max-width: ${breakpoint.small}) {
        width: 100%;
    }
`

export const SearchArea = styled.div`
    width: 180px;
    height: 30px;
    padding: 8 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    background-color: var(--color-bg-subtle);

    transition: var(--transition--media-query);
    @media (max-width: ${breakpoint.small}) {
        width: 100%;
    }
`

export const SearchInput = styled.input.attrs({
    placeholder: "검색..."
})`
    flex: 1;
    min-width: 0;

    border: none;
    outline: none;
    background: transparent;

    color: var(--neutral-900);

    &::placeholder {
        color: var(--neutral-500);
    }
`;

export const ProfileArea = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    cursor: pointer;
`

export const Nickname = styled.div`
    transition: var(--transition-media-query);
    @media (max-width: ${breakpoint.small}) {
        display: none;
    };
`